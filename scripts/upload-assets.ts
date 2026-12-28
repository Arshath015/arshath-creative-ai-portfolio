import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const BUCKET = "portfolio-assets";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const COMPRESS_ABOVE_SIZE = 48 * 1024 * 1024;
const MAX_COMPRESSED_SIZE = 45 * 1024 * 1024;
const CONCURRENCY = 4;
const WORK_DIRECTORY = path.resolve(process.cwd(), "Work");
const DATA_DIRECTORY = path.resolve(process.cwd(), "My-Data");
const TEMP_COMPRESSED_DIRECTORY = path.resolve(
  process.cwd(),
  ".tmp-compressed",
);
const MANIFEST_PATH = path.resolve(
  process.cwd(),
  "src",
  "data",
  "portfolio-manifest.json",
);

type AssetType = "image" | "video" | "document";

interface UploadAsset {
  sourcePath: string;
  uploadPath: string;
  storageKey: string;
  contentType: string;
  type: AssetType;
  categorySlug?: string;
  subcategory?: string | null;
}

interface ManifestItem {
  id: string;
  title: string;
  type: AssetType;
  extension: string;
  subcategory: string | null;
  url: string;
}

interface ManifestCategory {
  id: string;
  title: string;
  slug: string;
  totalItems: number;
  subcategories: string[];
  items: ManifestItem[];
}

const contentTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".bmp": "image/bmp",
  ".gif": "image/gif",
  ".heic": "image/heic",
  ".ico": "image/vnd.microsoft.icon",
  ".jpeg": "image/jpeg",
  ".jfif": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".tif": "image/tiff",
  ".tiff": "image/tiff",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
};

const uploadableExtensions = new Set(Object.keys(contentTypes));
let tempDirectoryCreated = false;

function slugify(value: string): string {
  const slug = value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "asset";
}

function displayTitle(value: string): string {
  return value
    .replace(/['’]/g, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function relativeSlug(value: string): string {
  return value
    .split(path.sep)
    .filter(Boolean)
    .map(slugify)
    .join("/");
}

function getContentType(filePath: string): string {
  return contentTypes[path.extname(filePath).toLowerCase()];
}

function runFfmpeg(args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const process = spawn("ffmpeg", args, {
      stdio: ["ignore", "ignore", "pipe"],
    });
    let stderrTail = "";

    process.stderr.setEncoding("utf8");
    process.stderr.on("data", (chunk: string) => {
      stderrTail = `${stderrTail}${chunk}`.slice(-4000);
    });
    process.on("error", reject);
    process.on("close", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(
          new Error(
            `ffmpeg exited with code ${String(code)}: ${stderrTail.trim()}`,
          ),
        );
      }
    });
  });
}

async function prepareUploadPath(
  sourcePath: string,
  storageKey: string,
  fileSize: number,
): Promise<string> {
  if (
    path.extname(sourcePath).toLowerCase() !== ".mp4" ||
    fileSize <= COMPRESS_ABOVE_SIZE
  ) {
    return sourcePath;
  }

  if (!tempDirectoryCreated) {
    await mkdir(TEMP_COMPRESSED_DIRECTORY);
    tempDirectoryCreated = true;
  }

  const suffix = createHash("sha256")
    .update(storageKey)
    .digest("hex")
    .slice(0, 12);
  const outputPath = path.join(
    TEMP_COMPRESSED_DIRECTORY,
    `${path.parse(sourcePath).name}-${suffix}.mp4`,
  );

  await runFfmpeg([
    "-y",
    "-i",
    sourcePath,
    "-vcodec",
    "libx264",
    "-crf",
    "26",
    "-preset",
    "fast",
    "-acodec",
    "aac",
    "-b:a",
    "128k",
    outputPath,
  ]);

  const compressedStats = await stat(outputPath);
  if (compressedStats.size >= MAX_COMPRESSED_SIZE) {
    throw new Error(
      `Compressed video is not below 45 MB: ${path.relative(
        process.cwd(),
        sourcePath,
      )}`,
    );
  }

  return outputPath;
}

function getAssetType(contentType: string): AssetType {
  if (contentType.startsWith("image/")) return "image";
  if (contentType.startsWith("video/")) return "video";
  return "document";
}

async function collectDirectory(
  directory: string,
  categoryDirectory: string,
): Promise<{ files: string[]; subcategories: string[] }> {
  const files: string[] = [];
  const subcategories: string[] = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      subcategories.push(
        relativeSlug(path.relative(categoryDirectory, entryPath)),
      );
      const nested = await collectDirectory(entryPath, categoryDirectory);
      files.push(...nested.files);
      subcategories.push(...nested.subcategories);
    } else if (entry.isFile()) {
      files.push(entryPath);
    }
  }

  return { files, subcategories };
}

async function getEligibleAsset(
  sourcePath: string,
  storageKey: string,
  categorySlug?: string,
  subcategory: string | null = null,
): Promise<UploadAsset | null> {
  const extension = path.extname(sourcePath).toLowerCase();
  if (!uploadableExtensions.has(extension)) {
    console.log(`[skip unsupported type] ${path.relative(process.cwd(), sourcePath)}`);
    return null;
  }

  const fileStats = await stat(sourcePath);
  const uploadPath = await prepareUploadPath(
    sourcePath,
    storageKey,
    fileStats.size,
  );
  const uploadStats = uploadPath === sourcePath ? fileStats : await stat(uploadPath);
  if (uploadStats.size > MAX_FILE_SIZE) {
    console.warn(
      `[skip >50 MB] ${path.relative(process.cwd(), sourcePath)} (${(
        uploadStats.size /
        (1024 * 1024)
      ).toFixed(2)} MB)`,
    );
    return null;
  }

  const contentType = getContentType(sourcePath);
  return {
    sourcePath,
    uploadPath,
    storageKey,
    contentType,
    type: getAssetType(contentType),
    categorySlug,
    subcategory,
  };
}

async function runUpload(): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.",
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const { data: buckets, error: bucketListError } =
    await supabase.storage.listBuckets();
  if (bucketListError) {
    throw new Error(`Could not list Supabase buckets: ${bucketListError.message}`);
  }

  const existingBucket = buckets.find((bucket) => bucket.name === BUCKET);
  if (!existingBucket) {
    const { error } = await supabase.storage.createBucket(BUCKET, {
      public: true,
    });
    if (error) {
      throw new Error(`Could not create ${BUCKET}: ${error.message}`);
    }
  } else if (!existingBucket.public) {
    const { error } = await supabase.storage.updateBucket(BUCKET, {
      public: true,
    });
    if (error) {
      throw new Error(`Could not make ${BUCKET} public: ${error.message}`);
    }
  }

  const categoryDirectories = (await readdir(WORK_DIRECTORY, {
    withFileTypes: true,
  }))
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  const categoryData: Array<{
    directory: string;
    slug: string;
    title: string;
    files: string[];
    subcategories: string[];
  }> = [];
  const assets: UploadAsset[] = [];

  for (const entry of categoryDirectories) {
    const categoryDirectory = path.join(WORK_DIRECTORY, entry.name);
    const slug = slugify(entry.name);
    const scan = await collectDirectory(categoryDirectory, categoryDirectory);
    const subcategories = [...new Set(scan.subcategories)].sort();
    categoryData.push({
      directory: categoryDirectory,
      slug,
      title: displayTitle(entry.name),
      files: scan.files,
      subcategories,
    });

    for (const sourcePath of scan.files) {
      const relativePath = path.relative(categoryDirectory, sourcePath);
      const parsed = path.parse(relativePath);
      const directorySlug = relativeSlug(parsed.dir);
      const storageKey = [
        slug,
        directorySlug,
        `${slugify(parsed.name)}${parsed.ext.toLowerCase()}`,
      ]
        .filter(Boolean)
        .join("/");
      const subcategory = parsed.dir ? relativeSlug(parsed.dir) : null;
      const asset = await getEligibleAsset(
        sourcePath,
        storageKey,
        slug,
        subcategory,
      );
      if (asset) assets.push(asset);
    }
  }

  const dataEntries = await readdir(DATA_DIRECTORY, { withFileTypes: true });
  const avatarEntry = dataEntries
    .filter(
      (entry) =>
        entry.isFile() && /^My-Pic\.[^.]+$/i.test(entry.name),
    )
    .sort((a, b) => a.name.localeCompare(b.name))[0];
  const resumePath = path.join(
    DATA_DIRECTORY,
    "Arshath_Farwyz_AI_Creative_Engineer_Resume.pdf",
  );
  if (!avatarEntry) {
    throw new Error("No My-Pic.* avatar file was found in My-Data.");
  }
  if (!dataEntries.some((entry) => entry.isFile() && entry.name === path.basename(resumePath))) {
    throw new Error("The requested resume PDF was not found in My-Data.");
  }

  const avatarPath = path.join(DATA_DIRECTORY, avatarEntry.name);
  const avatarAsset = await getEligibleAsset(
    avatarPath,
    `profile/${slugify(path.parse(avatarEntry.name).name)}${path.extname(avatarEntry.name).toLowerCase()}`,
  );
  const resumeAsset = await getEligibleAsset(
    resumePath,
    `profile/${slugify(path.parse(resumePath).name)}${path.extname(resumePath).toLowerCase()}`,
  );
  if (avatarAsset) assets.push(avatarAsset);
  if (resumeAsset) assets.push(resumeAsset);

  const failures: string[] = [];
  const uploadedUrls = new Map<string, string>();
  let nextAssetIndex = 0;
  const worker = async (): Promise<void> => {
    while (nextAssetIndex < assets.length) {
      const asset = assets[nextAssetIndex];
      nextAssetIndex += 1;
      try {
        const file = await readFile(asset.uploadPath);
        const { error } = await supabase.storage
          .from(BUCKET)
          .upload(asset.storageKey, file, {
            contentType: asset.contentType,
            upsert: true,
          });
        if (error) {
          failures.push(`${asset.storageKey}: ${error.message}`);
          console.error(`[upload failed] ${asset.storageKey}: ${error.message}`);
          continue;
        }

        const { data } = supabase.storage
          .from(BUCKET)
          .getPublicUrl(asset.storageKey);
        uploadedUrls.set(asset.sourcePath, data.publicUrl);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);
        failures.push(`${asset.storageKey}: ${message}`);
        console.error(`[upload failed] ${asset.storageKey}: ${message}`);
      }
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, assets.length) }, () => worker()),
  );
  if (failures.length > 0) {
    throw new Error(
      `${failures.length} asset upload(s) failed; manifest was not written.`,
    );
  }

  const categories: ManifestCategory[] = categoryData.map((category) => {
    const items = category.files.flatMap((sourcePath): ManifestItem[] => {
      const url = uploadedUrls.get(sourcePath);
      if (!url) return [];

      const relativePath = path.relative(category.directory, sourcePath);
      const parsed = path.parse(relativePath);
      const subcategory = parsed.dir ? relativeSlug(parsed.dir) : null;
      const key = [
        category.slug,
        subcategory,
        `${slugify(parsed.name)}${parsed.ext.toLowerCase()}`,
      ]
        .filter(Boolean)
        .join("/");

      return [
        {
          id: key,
          title: displayTitle(parsed.name),
          type: getAssetType(getContentType(sourcePath)),
          extension: parsed.ext.toLowerCase(),
          subcategory,
          url,
        },
      ];
    });

    return {
      id: category.slug,
      title: category.title,
      slug: category.slug,
      totalItems: items.length,
      subcategories: category.subcategories,
      items,
    };
  });

  await mkdir(path.dirname(MANIFEST_PATH), { recursive: true });
  await writeFile(
    MANIFEST_PATH,
    `${JSON.stringify(
      {
        profile: {
          avatarUrl: avatarAsset
            ? uploadedUrls.get(avatarAsset.sourcePath) ?? null
            : null,
          resumeUrl: resumeAsset
            ? uploadedUrls.get(resumeAsset.sourcePath) ?? null
            : null,
        },
        categories,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  console.log(
    JSON.stringify(
      {
        uploaded: uploadedUrls.size,
        skippedOver50MB: true,
        manifest: MANIFEST_PATH,
      },
      null,
      2,
    ),
  );
}

async function main(): Promise<void> {
  try {
    await runUpload();
  } finally {
    if (tempDirectoryCreated) {
      await rm(TEMP_COMPRESSED_DIRECTORY, { recursive: true });
    }
  }
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : String(error),
  );
  process.exitCode = 1;
});
