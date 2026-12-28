"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Menu,
  Play,
  Share2,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import manifestData from "@/data/portfolio-manifest.json";

type Category = (typeof manifestData.categories)[number];
type WorkItem = Category["items"][number];
type CollectionGroupId = "all" | "video" | "cosmetics" | "brand" | "spatial";
type DeckView = "slide" | "grid";
type FoundationOutputFormat =
  | "catalog"
  | "instagram-post"
  | "lifestyle-studio"
  | "editorial";

interface AssetRecord {
  category: Category;
  item: WorkItem;
}

const categories = manifestData.categories;
const motionCardCoverId =
  "motion-graphics-using-claude/how-i-edit-reel-v3.mp4";
const allAssets: AssetRecord[] = categories.flatMap((category) =>
  category.items.map((item) => ({ category, item })),
);
const totalAssets = allAssets.length;
const selectedCollectionSlugs = [
  "meta-ads-google-ads-creatives",
  "food-product-ai-ad-and-content-writing-and-generation",
  "motion-graphics-using-claude",
  "social-media-post",
  "product-brouchere-image-enhancement",
  "interior-designing-and-furnitures-using-ai",
  "website-design-preview",
  "cosmetics-foundation-catalogue-asset-creations-per-skus",
  "cosmetics-lipstic-catalogue-asset-creations-per-skus",
  "cad-conversion",
  "ai-human-model",
  "ai-video-s-model-concept-for-clothing-brand",
  "ai-packaging-design",
  "pitch-deck-creation",
  "product-designing-using-ai",
];
const selectedCollections = selectedCollectionSlugs
  .map((slug) => categories.find((category) => category.slug === slug))
  .filter((category): category is Category => category !== undefined);

const collectionGroups: {
  id: CollectionGroupId;
  label: string;
  slugs: string[];
}[] = [
  {
    id: "all",
    label: "All 15 Collections",
    slugs: selectedCollectionSlugs,
  },
  {
    id: "video",
    label: "Video & Motion",
    slugs: [
      "ai-video-s-model-concept-for-clothing-brand",
      "food-product-ai-ad-and-content-writing-and-generation",
      "motion-graphics-using-claude",
    ],
  },
  {
    id: "cosmetics",
    label: "Cosmetics & Fashion",
    slugs: [
      "ai-human-model",
      "ai-packaging-design",
      "cosmetics-foundation-catalogue-asset-creations-per-skus",
      "cosmetics-lipstic-catalogue-asset-creations-per-skus",
    ],
  },
  {
    id: "brand",
    label: "Brand, Ads & Decks",
    slugs: [
      "meta-ads-google-ads-creatives",
      "pitch-deck-creation",
      "product-brouchere-image-enhancement",
      "product-designing-using-ai",
      "social-media-post",
    ],
  },
  {
    id: "spatial",
    label: "CAD, Interior & Web",
    slugs: [
      "cad-conversion",
      "interior-designing-and-furnitures-using-ai",
      "website-design-preview",
    ],
  },
];

const systemBlocks = [
  {
    code: "01",
    title: "STAMP OS",
    subtitle: "MULTI-MODEL FASHION ROUTER",
    summary:
      "A virtual try-on pipeline built for high-volume fashion catalogues.",
    categorySlugs: [
      "cosmetics-foundation-catalogue-asset-creations-per-skus",
      "cosmetics-lipstic-catalogue-asset-creations-per-skus",
    ],
    metrics: ["06 model routes", "CLIP quality scoring", "AJIO / MYNTRA"],
    tags: ["FASHN AI", "CATVTON", "IDM-VTON", "FLUX LORA"],
  },
  {
    code: "02",
    title: "AD CREATIVE ENGINE",
    subtitle: "STORYBOARD → BLUEPRINT",
    summary:
      "Brand-DNA creative with typography, contrast, and variant validation.",
    categorySlugs: [
      "meta-ads-google-ads-creatives",
      "social-media-post",
      "pitch-deck-creation",
    ],
    metrics: ["storyboard QA", "type / contrast", "META / GOOGLE"],
    tags: ["BRAND SYSTEMS", "CAMPAIGNS", "A/B VARIANTS"],
  },
  {
    code: "03",
    title: "IMAGE-TO-CAD & 3D",
    subtitle: "REFERENCE → SPATIAL OUTPUT",
    summary:
      "Single-photo conversion into structured CAD and lightweight 3D.",
    categorySlugs: [
      "cad-conversion",
      "interior-designing-and-furnitures-using-ai",
    ],
    metrics: ["PYTHON / PYQT", "GEMINI VISION", "−80% drafting time"],
    tags: ["DIFFUSION", "2D CAD", "3D ASSETS"],
  },
  {
    code: "04",
    title: "CODE-DRIVEN MOTION LAB",
    subtitle: "SCRIPT → SOUND → CUT",
    summary:
      "Generative campaign films shaped with code, voice, and editorial.",
    categorySlugs: [
      "motion-graphics-using-claude",
      "ai-tool-test-for-video-gen",
      "food-product-ai-ad-and-content-writing-and-generation",
    ],
    metrics: ["CLAUDE / FFMPEG", "ELEVENLABS", "FLOW / RUNWAY"],
    tags: ["MOTION CODE", "VOICE", "CAMPAIGN FILMS"],
  },
];

const experience = [
  {
    period: "MAR 2026 — PRESENT",
    organization: "Stampsize",
    role: "AI Creative Engineer",
    location: "Bangalore",
    impact: "Fashion catalogue systems / STAMP OS",
  },
  {
    period: "MAY 2025 — FEB 2026",
    organization: "Altossa Projects LLP",
    role: "AI Engineer, Interior Visualization",
    location: "Hyderabad",
    impact: "Image-to-CAD / 80% faster drafting",
  },
  {
    period: "DEC 2024 — MAY 2025",
    organization: "Syncorb",
    role: "AI / ML Developer Intern",
    location: "Chennai",
    impact: "Applied AI / model workflows",
  },
  {
    period: "DEC 2023 — JAN 2024",
    organization: "Smart Knower",
    role: "AI Intern",
    location: "Chennai",
    impact: "AI / ML foundations",
  },
  {
    period: "2021 — 2025",
    organization: "B.S. Abdur Rahman Crescent Institute",
    role: "B.Tech, AI & Data Science",
    location: "Chennai",
    impact: "CGPA 8.3",
  },
];

const capabilities = [
  {
    title: "Creative AI",
    tools: ["Diffusion", "Flux LoRA", "ComfyUI", "ControlNet", "VLMs", "CLIP"],
  },
  {
    title: "Motion & Filmmaking",
    tools: [
      "Claude motion code",
      "ElevenLabs",
      "Google Flow",
      "Runway",
      "CapCut",
      "FFmpeg",
    ],
  },
  {
    title: "CAD & 3D",
    tools: [
      "Autodesk",
      "Revit",
      "Python / PyQt",
      "Blender API",
      "Gemini Vision",
    ],
  },
  {
    title: "Full-Stack",
    tools: ["Python", "Next.js", "Supabase", "n8n", "Three.js", "API systems"],
  },
];

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arshath-farwyz-2ba0b0226/",
  },
  { label: "GitHub", href: "https://github.com/Arshath015" },
  {
    label: "Live portfolio",
    href: "https://arshathfarwyz.lovable.app/creative-portfolio",
  },
];

const categoryDisplayTitles: Record<string, string> = {
  "ai-human-model": "AI Human Model",
  "ai-packaging-design": "AI Packaging Design",
  "ai-tool-test-for-video-gen": "AI Video Generation Tests",
  "ai-video-s-model-concept-for-clothing-brand":
    "AI Video Model Concepts — Clothing",
  "cad-conversion": "CAD Conversion",
  "cosmetics-foundation-catalogue-asset-creations-per-skus":
    "Cosmetics Foundation Catalogue",
  "cosmetics-lipstic-catalogue-asset-creations-per-skus":
    "Cosmetics Lipstick Catalogue",
  "food-product-ai-ad-and-content-writing-and-generation":
    "Food Product AI Ads",
  "interior-designing-and-furnitures-using-ai": "Interior & Furniture Design",
  "meta-ads-google-ads-creatives": "Meta & Google Ads Creatives",
  "motion-graphics-using-claude": "Motion Graphics with Claude",
  "pitch-deck-creation": "Pitch Deck Creation",
  "product-brouchere-image-enhancement": "Product Brochure Enhancement",
  "product-designing-using-ai": "AI Product Design",
  "social-media-post": "Social Media Posts",
  "website-design-preview": "Website Design Preview",
};

const collectionScopes: Record<string, string> = {
  "ai-human-model": "AI-generated talent and catalogue-ready model imagery",
  "ai-packaging-design": "Packaging concepts built for distinctive shelf presence",
  "ai-tool-test-for-video-gen": "Generative video experiments and visual tests",
  "ai-video-s-model-concept-for-clothing-brand":
    "Fashion-film concepts and AI-led clothing visuals",
  "cad-conversion": "Photograph-to-CAD studies and technical transformations",
  "cosmetics-foundation-catalogue-asset-creations-per-skus":
    "SKU-accurate shade consistency across five foundation tones",
  "cosmetics-lipstic-catalogue-asset-creations-per-skus":
    "Lipstick catalogue imagery organized across five shades",
  "food-product-ai-ad-and-content-writing-and-generation":
    "Food-product campaign films from concept through execution",
  "interior-designing-and-furnitures-using-ai":
    "Interior scenes, furniture breakdowns, and product concepts",
  "meta-ads-google-ads-creatives":
    "Paid-social storyboards, campaign frames, and video cuts",
  "motion-graphics-using-claude":
    "Code-assisted motion design and creator-focused film work",
  "pitch-deck-creation": "Presentation systems for clear visual storytelling",
  "product-brouchere-image-enhancement":
    "Product imagery refined for sharp, consistent brand communication",
  "product-designing-using-ai": "AI-assisted product concepts and visual studies",
  "social-media-post": "Social-first stories, carousels, and kinetic typography",
  "website-design-preview": "Web direction and interface visual explorations",
};

function getCategoryDisplayTitle(category: Category): string {
  return categoryDisplayTitles[category.slug] ?? titleCase(category.title);
}

function getAssetIndex(asset: AssetRecord, assets = allAssets): number {
  return assets.findIndex(
    (candidate) =>
      candidate.category.slug === asset.category.slug &&
      candidate.item.id === asset.item.id,
  );
}

function getCategoryAssetIndex(asset: AssetRecord): number {
  return asset.category.items.findIndex((item) => item.id === asset.item.id);
}

function getVisualAsset(slugs: string[]): AssetRecord | undefined {
  const entries = slugs.flatMap((slug) => {
    const category = categories.find((entry) => entry.slug === slug);
    return category
      ? category.items.map((item) => ({ category, item }))
      : [];
  });

  return (
    entries.find((entry) => entry.item.type === "image") ??
    entries.find((entry) => entry.item.type === "video") ??
    entries[0]
  );
}

function getCategoryImageAsset(category: Category): AssetRecord | undefined {
  const item = category.items.find((entry) => entry.type === "image");
  return item ? { category, item } : undefined;
}

const videoBenchmarkCategory = categories.find(
  ({ slug }) => slug === "ai-tool-test-for-video-gen",
);
const videoBenchmarkSource = videoBenchmarkCategory
  ? getCategoryImageAsset(videoBenchmarkCategory)
  : undefined;
const videoBenchmarkAssets: AssetRecord[] = videoBenchmarkCategory
  ? videoBenchmarkCategory.items
      .filter((item) => item.type === "video")
      .map((item) => ({ category: videoBenchmarkCategory, item }))
  : [];

const benchmarkToolNames: Record<string, string> = {
  "adobe firely": "Adobe Firefly Video",
  hailuo: "Hailuo",
  kling: "Kling",
  lumalabs: "Luma Labs",
  pika: "Pika",
  pixverse: "PixVerse",
  runwayml: "Runway",
  sora: "Sora",
  sora2: "Sora 2",
  synthesia: "Synthesia",
  veo1: "Veo 1",
  veo2: "Veo 2",
};

function getBenchmarkToolName(item: WorkItem): string {
  return benchmarkToolNames[item.title.toLowerCase()] ?? titleCase(item.title);
}

function getVideoPreviewUrl(url: string): string {
  return `${url.split("#")[0]}#t=0.1`;
}

function getVideoPosterUrl(item: WorkItem): string {
  return `/video-posters/${item.id.replace(/\.mp4$/i, ".jpg")}`;
}

type BenchmarkReadout = {
  cost: string;
  latency: string;
  motion: string;
  bestUse: string;
  basis: string;
};

const benchmarkReadouts: Record<string, BenchmarkReadout> = {
  "adobe firely": {
    cost: "~$0.60–$1.25 / 5s (720p)",
    latency: "~30–50s",
    motion: "8.4 / 10",
    bestUse: "Brand-safe commercial assets & Creative Cloud workflow",
    basis: "User-supplied estimate",
  },
  hailuo: {
    cost: "~$0.15–$0.25 / 5s",
    latency: "~25–45s",
    motion: "8.5 / 10",
    bestUse: "High-volume budget testing & rapid prototyping",
    basis: "User-supplied estimate",
  },
  kling: {
    cost: "~$0.40–$0.70 / 5s (720p)",
    latency: "~35–60s",
    motion: "9.2 / 10",
    bestUse: "Complex physics, dynamic camera & product motion",
    basis: "User-supplied estimate",
  },
  lumalabs: {
    cost: "~$0.30–$0.80 / 5s",
    latency: "~30–60s",
    motion: "8.6 / 10",
    bestUse: "Cinematic camera movement & detailed scene transitions",
    basis: "Directional estimate",
  },
  pika: {
    cost: "~$0.20–$0.50 / 5s",
    latency: "~20–45s",
    motion: "8.1 / 10",
    bestUse: "Stylized social clips & image-to-video effects",
    basis: "Directional estimate",
  },
  pixverse: {
    cost: "~$0.10–$0.35 / 5s",
    latency: "~15–40s",
    motion: "8.0 / 10",
    bestUse: "Rapid social concepts & character animation",
    basis: "Directional estimate",
  },
  runwayml: {
    cost: "~$0.25–$0.60 / 5s",
    latency: "~20–40s",
    motion: "9.0 / 10",
    bestUse: "Controllable commercial shots & fast iteration",
    basis: "User-supplied estimate",
  },
  sora: {
    cost: "~$0.30–$0.90 / 5s (720p estimate)",
    latency: "~40–85s",
    motion: "8.6 / 10",
    bestUse: "Cinematic scenes with broad composition and camera motion",
    basis: "Directional estimate",
  },
  sora2: {
    cost: "~$0.50–$1.50 / 5s (720p)",
    latency: "~45–90s",
    motion: "8.9 / 10",
    bestUse: "Cinematic storytelling & multi-subject scenes",
    basis: "User-supplied estimate",
  },
  synthesia: {
    cost: "Subscription / credits; not per-run",
    latency: "~60–180s",
    motion: "7.8 / 10",
    bestUse: "Presenter-led explainers & training videos",
    basis: "Directional estimate",
  },
  veo1: {
    cost: "~$0.60–$1.50 / 5s",
    latency: "~35–70s",
    motion: "8.9 / 10",
    bestUse: "Photorealistic scenes & image-to-video studies",
    basis: "Directional estimate",
  },
  veo2: {
    cost: "~$0.75–$2.00 / 5s (with audio)",
    latency: "~30–55s",
    motion: "9.3 / 10",
    bestUse: "Native audio-visual sync & photorealistic lighting",
    basis: "Veo 3.1 / Fast reference",
  },
};

function getBenchmarkReadout(item: WorkItem): BenchmarkReadout {
  return benchmarkReadouts[item.title.toLowerCase()] ?? {
    cost: "No rate supplied",
    latency: "No run time supplied",
    motion: "Not rated",
    bestUse: "Use-case not supplied",
    basis: "Directional estimate",
  };
}

const benchmarkPromptConfig = {
  prompt:
    "Cinematic aerial push-in over an urban rooftop at golden hour, warm volumetric sunlight, subtle camera gimbal motion, photorealistic 35mm film grain",
  parameters: {
    aspect_ratio: "16:9",
    duration_sec: 5,
    fps: 24,
    motion_intensity: "medium",
    seed: 409281,
  },
  guardrails: {
    safety_filter: "strict",
    no_morphing_artifacts: true,
    temporal_consistency: "high",
    brand_safe: true,
  },
  model_diff_tags: [
    "physics_coherence",
    "camera_control",
    "lighting_stability",
    "cost_efficiency",
  ],
};

const benchmarkPromptJson = JSON.stringify(benchmarkPromptConfig, null, 2);
const visualShortlistKeys = ["kling", "veo2", "sora2", "runwayml", "lumalabs"];
const promptShortlistKeys = ["kling", "veo2", "runwayml"];

function getBenchmarkAssetIndex(assets: AssetRecord[], key: string): number {
  return assets.findIndex((asset) => asset.item.title.toLowerCase() === key);
}

function getBenchmarkNodeLabel(asset: AssetRecord): string {
  return asset.item.title.toLowerCase() === "veo2"
    ? "Veo / Flow"
    : getBenchmarkToolName(asset.item);
}

const featuredCollectionPlans: Record<
  string,
  {
    finalOutputId: string;
    supportingAssetIds: string[];
    supportingTitle: string;
    supportingNote: string;
  }
> = {
  "food-product-ai-ad-and-content-writing-and-generation": {
    finalOutputId:
      "food-product-ai-ad-and-content-writing-and-generation/output1.mp4",
    supportingAssetIds: [
      "food-product-ai-ad-and-content-writing-and-generation/cinematic-snack-packet-reel-generation.mp4",
      "food-product-ai-ad-and-content-writing-and-generation/cinematic-tiramisu-mascot-reel-generation.mp4",
      "food-product-ai-ad-and-content-writing-and-generation/snack-packet-confrontation-cinematic-video.mp4",
    ],
    supportingTitle: "3 AI-generated input clips",
    supportingNote: "Source clips shown alongside the compiled campaign output.",
  },
  "motion-graphics-using-claude": {
    finalOutputId:
      "motion-graphics-using-claude/how-i-edit-my-reels-with-claude-youtube-16x9-v5.mp4",
    supportingAssetIds: [
      "motion-graphics-using-claude/how-i-edit-reel-v3.mp4",
      "motion-graphics-using-claude/story-1.png",
      "motion-graphics-using-claude/thumbnail3.png",
    ],
    supportingTitle: "Supporting source media",
    supportingNote:
      "The folder has one additional edit and three still frames, not three separate raw video clips.",
  },
};

const marqueeEntries = [
  { label: "AI FILMMAKING", slug: "ai-tool-test-for-video-gen" },
  { label: "CLAUDE MOTION GRAPHICS", slug: "motion-graphics-using-claude" },
  {
    label: "FASHION VTON",
    slug: "cosmetics-foundation-catalogue-asset-creations-per-skus",
  },
  { label: "IMAGE-TO-CAD", slug: "cad-conversion" },
  { label: "GENERATIVE ADS", slug: "meta-ads-google-ads-creatives" },
  {
    label: "3D & SPATIAL",
    slug: "interior-designing-and-furnitures-using-ai",
  },
].map((entry) => ({
  ...entry,
  asset: categories
    .filter(({ slug }) => slug === entry.slug)
    .flatMap(getCategoryImageAsset)[0],
}));

const ambientCollageAssets = categories
  .map(getCategoryImageAsset)
  .filter((asset): asset is AssetRecord => asset !== undefined)
  .slice(0, 12);

const collagePositions = [
  { top: "2%", left: "2%", width: "30%", ratio: "4 / 3", angle: -7, layer: 11 },
  { top: "3%", left: "38%", width: "28%", ratio: "5 / 4", angle: 5, layer: 14 },
  { top: "4%", left: "70%", width: "26%", ratio: "3 / 2", angle: -3, layer: 12 },
  { top: "34%", left: "1%", width: "28%", ratio: "3 / 2", angle: 6, layer: 13 },
  { top: "35%", left: "31%", width: "25%", ratio: "5 / 4", angle: -4, layer: 11 },
  { top: "33%", left: "71%", width: "27%", ratio: "4 / 3", angle: 4, layer: 16 },
  { top: "67%", left: "3%", width: "29%", ratio: "3 / 2", angle: -5, layer: 15 },
  { top: "68%", left: "38%", width: "28%", ratio: "3 / 2", angle: 3, layer: 12 },
  { top: "65%", left: "70%", width: "27%", ratio: "3 / 2", angle: -6, layer: 14 },
  { top: "13%", left: "23%", width: "25%", ratio: "3 / 2", angle: 8, layer: 17 },
  { top: "51%", left: "2%", width: "25%", ratio: "4 / 3", angle: -2, layer: 18 },
  { top: "50%", left: "73%", width: "24%", ratio: "3 / 2", angle: 4, layer: 19 },
];

const motionCategory = categories.find(
  ({ slug }) => slug === "motion-graphics-using-claude",
);
const heroVideoAsset = motionCategory?.items.find(
  (item) => item.type === "video",
);

function getDisplayTitle(asset: AssetRecord): string {
  const { category, item } = asset;
  if (
    category.slug === "product-brouchere-image-enhancement" &&
    item.id === "product-brouchere-image-enhancement/gatewat-sensor.png"
  ) {
    return "Gateway Sensor";
  }
  const position = String(getCategoryAssetIndex(asset) + 1).padStart(2, "0");
  const raw = item.title
    .replace(/\.[a-z\d]+$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\bupdaated\b/gi, "updated")
    .replace(/\bupdated\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const firstNumber = raw.match(/\d+/)?.[0];
  const ordinal = String(Number(firstNumber ?? position)).padStart(2, "0");

  const modelGender = raw.match(/\b(female|male)\s*(\d*)/i)?.[1];
  if (category.slug === "ai-human-model" && modelGender) {
    return `${modelGender.toLowerCase() === "male" ? "Menswear" : "Studio"} Lookbook ${ordinal}`;
  }
  if (item.type === "video") return `Campaign Film ${position}`;
  if (
    category.slug === "ai-video-s-model-concept-for-clothing-brand" &&
    /^\d/.test(raw)
  ) {
    return `Fashion Lookbook ${ordinal}`;
  }
  if (
    category.slug === "meta-ads-google-ads-creatives" &&
    /^\d/.test(raw)
  ) {
    return `Campaign Creative ${ordinal}`;
  }
  if (category.slug === "cad-conversion" && /^\d/.test(raw)) {
    return `CAD Study ${ordinal}`;
  }
  if (category.slug === "ai-packaging-design" && /^\d/.test(raw)) {
    return `Packaging Study ${ordinal}`;
  }
  if (
    [
      "cosmetics-foundation-catalogue-asset-creations-per-skus",
      "cosmetics-lipstic-catalogue-asset-creations-per-skus",
    ].includes(category.slug)
  ) {
    return titleCase(raw);
  }
  if (!raw || /^\d+(?:\s+\d+)*$/.test(raw)) {
    return `Visual Study ${ordinal}`;
  }

  return titleCase(raw);
}

function titleCase(value: string): string {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => {
      if (/^(ai|vton|cad|3d|pdf|sku|meta|google|llm)$/i.test(word)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

function formatSubcategory(value: string): string {
  const shade = value.match(/(?:aof-dewy-)?shade-(\d+)$/i);
  if (shade) return `Shade ${shade[1]}`;
  if (/^\d+$/.test(value)) return `Shade ${value}`;

  const labels: Record<string, string> = {
    "furniture-breakdown": "Furniture breakdown",
    "product-concept": "Product concept",
    "graphic-theme-based-post": "Graphic theme",
    "kinetic-bold-typography": "Kinetic typography",
    "linkedin-instragm-post": "LinkedIn / Instagram",
    "problem-carasol": "Problem carousel",
    "story-carasol": "Story carousel",
    "trend-based-post": "Trend based",
    images: "Images",
    "videos-ai-scripting-frame-gen-scene-gen-voiceover": "Video pipeline",
    "long-form-details-product-videos": "Long form",
    "short-form-videos-for-ad": "Short form ads",
  };

  return value
    .split("/")
    .map(
      (part) =>
        labels[part] ??
        titleCase(part.replace(/-/g, " ").replace(/\bgen\b/gi, "generation")),
    )
    .join(" / ");
}

function formatDeckSubcategory(category: Category, value: string): string {
  const foundationShade = value.match(/^aof-dewy-shade-(\d+)$/i);
  if (foundationShade) return `AOF Dewy Shade ${foundationShade[1]}`;
  if (
    category.slug === "cosmetics-lipstic-catalogue-asset-creations-per-skus" &&
    /^\d+$/.test(value)
  ) {
    return value;
  }

  const labels: Record<string, string> = {
    "furniture-breakdown": "Furniture Breakdown",
    "product-concept": "Product Concept",
    images: "Images",
    "videos-ai-scripting-frame-gen-scene-gen-voiceover":
      "AI Scripting / Frame Gen / Scene Gen",
    "videos-ai-scripting-frame-gen-scene-gen-voiceover/long-form-details-product-videos":
      "Long Form",
    "videos-ai-scripting-frame-gen-scene-gen-voiceover/short-form-videos-for-ad":
      "Short Form",
    "graphic-theme-based-post": "Graphic Theme",
    "graphic-theme-based-post/kinetic-bold-typography":
      "Kinetic Bold Typography",
    "linkedin-instragm-post": "LinkedIn / Instagram",
    "problem-carasol": "Problem Carousel",
    "story-carasol": "Story Carousel",
    "trend-based-post": "Trend Based",
  };

  return labels[value] ?? formatSubcategory(value);
}

function subcategoryIncludes(itemSubcategory: string | null, selected: string) {
  return Boolean(
    itemSubcategory &&
      (itemSubcategory === selected ||
        itemSubcategory.startsWith(`${selected}/`)),
  );
}

type ContextualMockupKind = "instagram" | "linkedin" | "youtube" | "ad";

function getContextualMockupKind(
  asset: AssetRecord,
): ContextualMockupKind | null {
  const subcategory = asset.item.subcategory?.toLowerCase() ?? "";

  if (asset.category.slug === "social-media-post") {
    if (subcategory.includes("linkedin")) return "linkedin";
    if (
      subcategory.includes("carasol") ||
      subcategory.includes("carousel")
    ) {
      return "instagram";
    }
    return subcategory ? "instagram" : null;
  }

  if (asset.category.slug === "meta-ads-google-ads-creatives") return "ad";

  if (
    asset.item.type === "video" &&
    (asset.category.slug === "motion-graphics-using-claude" ||
      subcategory.includes("long-form"))
  ) {
    return "youtube";
  }

  return null;
}

function getInstagramCarouselAssets(asset: AssetRecord): AssetRecord[] {
  const subcategory = asset.item.subcategory?.toLowerCase() ?? "";
  if (
    asset.category.slug !== "social-media-post" ||
    !subcategory.includes("carasol") && !subcategory.includes("carousel")
  ) {
    return [];
  }

  return asset.category.items
    .filter(
      (item) =>
        item.type === "image" && item.subcategory === asset.item.subcategory,
    )
    .map((item) => ({ category: asset.category, item }));
}

function getSocialPostSlides(asset: AssetRecord): AssetRecord[] {
  const kind = getContextualMockupKind(asset);
  if (kind !== "instagram" && kind !== "linkedin") return [];

  const subcategory = asset.item.subcategory?.toLowerCase() ?? "";
  if (
    kind === "instagram" &&
    (subcategory.includes("carasol") || subcategory.includes("carousel"))
  ) {
    const carouselSlides = getInstagramCarouselAssets(asset);
    return carouselSlides.length > 0 ? carouselSlides : [asset];
  }

  const slides = asset.category.items
    .filter(
      (item) =>
        item.subcategory === asset.item.subcategory &&
        item.type !== "document" &&
        getContextualMockupKind({ category: asset.category, item }) === kind,
    )
    .map((item) => ({ category: asset.category, item }));

  return slides.length > 0 ? slides : [asset];
}

function getAdCreativeSlides(asset: AssetRecord): AssetRecord[] {
  if (asset.category.slug !== "meta-ads-google-ads-creatives") return [];

  const slides = asset.category.items
    .filter(
      (item) =>
        item.subcategory === asset.item.subcategory &&
        item.type !== "document",
    )
    .map((item) => ({ category: asset.category, item }));

  return slides.length > 0 ? slides : [asset];
}

function getContextualMediaSlides(asset: AssetRecord): AssetRecord[] {
  const kind = getContextualMockupKind(asset);
  if (kind === "instagram" || kind === "linkedin") {
    return getSocialPostSlides(asset);
  }
  if (kind === "ad") return getAdCreativeSlides(asset);
  if (kind === "youtube") {
    const videos = asset.category.items
      .filter(
        (item) =>
          item.subcategory === asset.item.subcategory &&
          item.type === "video",
      )
      .map((item) => ({ category: asset.category, item }));
    return videos.length > 0 ? videos : [asset];
  }
  return [];
}

function getAdPlacementAssets(asset: AssetRecord): AssetRecord[] {
  if (asset.category.slug !== "meta-ads-google-ads-creatives") return [];

  const images = asset.category.items.filter(
    (item) => item.type === "image" && item.subcategory === "images",
  );
  const selectedIndex = images.findIndex((item) => item.id === asset.item.id);
  const orderedImages =
    selectedIndex > 0
      ? [...images.slice(selectedIndex), ...images.slice(0, selectedIndex)]
      : images;

  return orderedImages.map((item) => ({ category: asset.category, item }));
}

function MediaVisual({ asset }: { asset: AssetRecord }) {
  const [unavailable, setUnavailable] = useState(false);
  const previewRef = useRef<HTMLVideoElement>(null);

  if (unavailable) {
    return (
      <span className="media-fallback">
        <ImageIcon size={28} strokeWidth={1.5} />
        <span>Preview unavailable</span>
      </span>
    );
  }

  if (asset.item.type === "image") {
    return (
      // Native image sizing preserves source aspect ratios in the masonry.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="media-image"
        src={asset.item.url}
        alt={`${getDisplayTitle(asset)} — ${getCategoryDisplayTitle(asset.category)}`}
        loading="lazy"
        decoding="async"
        onError={() => setUnavailable(true)}
      />
    );
  }

  if (asset.item.type === "video") {
    const playPreview = () => {
      void previewRef.current?.play().catch((error: unknown) => {
        console.warn("Portfolio preview playback failed.", error);
      });
    };
    const pausePreview = () => {
      if (!previewRef.current) return;
      previewRef.current.pause();
      previewRef.current.currentTime = 0;
    };

    return (
      <>
        <video
          ref={previewRef}
          className="media-video"
          src={getVideoPreviewUrl(asset.item.url)}
          poster={getVideoPosterUrl(asset.item)}
          muted
          playsInline
          loop
          preload="metadata"
          onMouseEnter={playPreview}
          onMouseLeave={pausePreview}
          onFocus={playPreview}
          onBlur={pausePreview}
          onError={() => setUnavailable(true)}
        />
        <span className="media-kind">
          <Play size={11} fill="currentColor" /> Film
        </span>
      </>
    );
  }

  return (
    <span className="document-preview">
      <FileText size={32} strokeWidth={1.4} />
      <span>PDF / document</span>
    </span>
  );
}

function SafeAssetImage({
  asset,
  alt,
  sizes,
  className,
  loading = "lazy",
  decoding = "async",
  unoptimized = false,
}: {
  asset: AssetRecord;
  alt: string;
  sizes: string;
  className?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  unoptimized?: boolean;
}) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable || asset.item.type !== "image") {
    return (
      <span className={`asset-image-fallback${className ? ` ${className}` : ""}`}>
        <ImageIcon size={20} strokeWidth={1.5} />
      </span>
    );
  }

  return (
    <Image
      className={className}
      src={encodeURI(asset.item.url)}
      alt={alt}
      fill
      sizes={sizes}
      loading={loading}
      decoding={decoding}
      unoptimized={unoptimized}
      onError={() => setUnavailable(true)}
    />
  );
}

function DeckCover({ category }: { category: Category }) {
  const [unavailable, setUnavailable] = useState(false);
  const imageAsset = getCategoryImageAsset(category);
  const videoItems = category.items.filter((item) => item.type === "video");
  const videoItem =
    category.slug === "motion-graphics-using-claude"
      ? category.items.find(
          (item) =>
            item.id === motionCardCoverId && item.type === "video",
        )
      : category.slug === "meta-ads-google-ads-creatives"
        ? videoItems[9] ?? videoItems[0]
        : videoItems[0];

  if (unavailable && videoItem) {
    return (
      <span
        className="deck-cover-video-fallback"
        style={{
          backgroundImage: `url("${getVideoPosterUrl(videoItem)}")`,
        }}
        aria-label={`${getCategoryDisplayTitle(category)} video preview`}
      >
        <span>Motion preview</span>
      </span>
    );
  }

  if (unavailable) {
    const hasPdf = category.items.some((item) => item.extension === ".pdf");

    return (
      <span className="deck-cover-fallback">
        <FileText size={28} strokeWidth={1.4} />
        <span>{hasPdf ? "PDF Collection" : "Collection preview"}</span>
      </span>
    );
  }

  if (category.slug === "pitch-deck-creation") {
    const pdfs = category.items.filter((item) => item.extension === ".pdf");
    return (
      <span className="pitch-deck-preview" aria-label="Pitch deck cover previews">
        {pdfs.slice(0, 3).map((item, index) => (
          <iframe
            className={`pitch-deck-page pitch-deck-page--${index + 1}`}
            key={item.id}
            src={`${item.url}#page=1&view=FitH&toolbar=0&navpanes=0`}
            title={`${item.title} cover page`}
            loading="lazy"
            tabIndex={-1}
          />
        ))}
        <span className="pitch-deck-preview-label">3 pitch decks</span>
      </span>
    );
  }

  if (
    (category.slug === "meta-ads-google-ads-creatives" ||
      category.slug === "motion-graphics-using-claude") &&
    videoItem
  ) {
    return (
      <video
        className="deck-cover-video"
        src={getVideoPreviewUrl(videoItem.url)}
        poster={getVideoPosterUrl(videoItem)}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onError={() => setUnavailable(true)}
      />
    );
  }

  if (imageAsset) {
    return (
      <SafeAssetImage
        asset={imageAsset}
        alt=""
        sizes="(max-width: 760px) 90vw, (max-width: 1200px) 45vw, 25vw"
        className="deck-cover-image"
      />
    );
  }

  if (!videoItem) {
    const hasPdf = category.items.some((item) => item.extension === ".pdf");
    return (
      <span className="deck-cover-fallback">
        <FileText size={28} strokeWidth={1.4} />
        <span>{hasPdf ? "PDF Collection" : "Collection preview"}</span>
      </span>
    );
  }

  return (
    <video
      className="deck-cover-video"
      src={getVideoPreviewUrl(videoItem.url)}
      poster={getVideoPosterUrl(videoItem)}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      onError={() => setUnavailable(true)}
    />
  );
}

function getDeckFolderCount(category: Category): number {
  return new Set(
    category.items.flatMap((item) =>
      item.subcategory ? [item.subcategory] : [],
    ),
  ).size;
}

function getCollectionItemCount(category: Category): number {
  return category.slug === "cad-conversion" ? 18 : category.totalItems;
}

function CollectionDeckCard({
  category,
  index,
  reducedMotion,
  onOpen,
}: {
  category: Category;
  index: number;
  reducedMotion: boolean;
  onOpen: (category: Category) => void;
}) {
  const subfolderCount = getDeckFolderCount(category);
  const folderLabel =
    category.slug === "cosmetics-foundation-catalogue-asset-creations-per-skus" ||
    category.slug === "cosmetics-lipstic-catalogue-asset-creations-per-skus"
      ? "Shades"
      : "Folders";

  return (
    <motion.button
      className="project-deck-card"
      type="button"
      onClick={() => onOpen(category)}
      aria-label={`Open ${getCategoryDisplayTitle(category)} deck, ${getCollectionItemCount(category)} assets`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reducedMotion ? 0 : 0.5,
        delay: reducedMotion ? 0 : (index % 4) * 0.045,
        ease: [0.16, 1, 0.3, 1],
      }}
      layout
    >
      <span className="project-deck-cover">
        <DeckCover category={category} />
        <span className="project-deck-index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="project-deck-count">{getCollectionItemCount(category)} Assets</span>
      </span>
      <span className="project-deck-copy">
        <span className="project-deck-scope">
          {collectionScopes[category.slug] ?? "Creative production archive"}
        </span>
        <strong>{getCategoryDisplayTitle(category)}</strong>
        <span className="project-deck-footer">
          {subfolderCount > 0
            ? `${subfolderCount} ${folderLabel}`
            : `${getCollectionItemCount(category)} Works`}
          <span>Open Deck <ArrowRight size={15} /></span>
        </span>
      </span>
    </motion.button>
  );
}

function DeckSlideMedia({
  asset,
  eager = false,
  muted = false,
  autoPlay = true,
  managePlayback = false,
  onAspectRatioChange,
}: {
  asset: AssetRecord;
  eager?: boolean;
  muted?: boolean;
  autoPlay?: boolean;
  managePlayback?: boolean;
  onAspectRatioChange?: (aspectRatio: number) => void;
}) {
  const [unavailable, setUnavailable] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const title = getDisplayTitle(asset);

  useEffect(() => {
    if (!managePlayback || !videoRef.current) return;

    if (!autoPlay) {
      videoRef.current.pause();
      return;
    }

    void videoRef.current.play().catch((error: unknown) => {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Ad creative playback failed.", error);
    });
  }, [autoPlay, managePlayback]);

  if (asset.item.type === "image") {
    if (unavailable) {
      return (
        <div className="deck-slide-fallback">
          <ImageIcon size={38} />
          <span>Preview unavailable</span>
          <a href={asset.item.url} target="_blank" rel="noreferrer">
            Open original image <ExternalLink size={15} />
          </a>
        </div>
      );
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="deck-slide-image"
        src={encodeURI(asset.item.url)}
        alt={`${title} — ${getCategoryDisplayTitle(asset.category)}`}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        onLoad={(event) => {
          const { naturalWidth, naturalHeight } = event.currentTarget;
          if (naturalWidth > 0 && naturalHeight > 0) {
            onAspectRatioChange?.(naturalWidth / naturalHeight);
          }
        }}
        onError={() => setUnavailable(true)}
      />
    );
  }

  if (asset.item.type === "video") {
    if (unavailable) {
      return (
        <div className="deck-slide-fallback">
          <Play size={38} />
          <span>Video preview unavailable</span>
          <a href={asset.item.url} target="_blank" rel="noreferrer">
            Open Video <ExternalLink size={15} />
          </a>
        </div>
      );
    }

    return (
      <video
        ref={videoRef}
        className="deck-slide-video"
        src={getVideoPreviewUrl(asset.item.url)}
        poster={getVideoPosterUrl(asset.item)}
        controls
        autoPlay={managePlayback ? false : autoPlay}
        muted={muted}
        playsInline
        preload="metadata"
        onLoadedMetadata={(event) => {
          const { videoWidth, videoHeight } = event.currentTarget;
          if (videoWidth > 0 && videoHeight > 0) {
            onAspectRatioChange?.(videoWidth / videoHeight);
          }
        }}
        onError={() => setUnavailable(true)}
      />
    );
  }

  if (asset.item.extension === ".pdf") {
    return (
      <div className="deck-slide-pdf">
        <iframe src={`${asset.item.url}#view=FitH`} title={title} />
        <a href={asset.item.url} target="_blank" rel="noreferrer">
          Open PDF Document <ExternalLink size={15} />
        </a>
      </div>
    );
  }

  return (
    <div className="deck-slide-fallback">
      <FileText size={38} />
      <span>{title}</span>
      <a href={asset.item.url} target="_blank" rel="noreferrer">
        Open Document <ExternalLink size={15} />
      </a>
    </div>
  );
}

function DeckThumbnail({
  asset,
  eager = false,
}: {
  asset: AssetRecord;
  eager?: boolean;
}) {
  if (asset.item.type === "image") {
    return (
      <SafeAssetImage
        asset={asset}
        alt=""
        sizes="96px"
        className="deck-thumbnail-image"
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        unoptimized={eager}
      />
    );
  }
  if (asset.item.type === "video") {
    return (
      <span className="deck-video-thumb">
        <video
          className="deck-thumbnail-video"
          src={getVideoPreviewUrl(asset.item.url)}
          poster={getVideoPosterUrl(asset.item)}
          muted
          playsInline
          preload="metadata"
        />
        <span className="deck-video-thumb-icon">
          <Play size={16} fill="currentColor" />
        </span>
      </span>
    );
  }
  return <FileText size={20} strokeWidth={1.4} />;
}

function FoundationCatalogShowcase({
  assets,
  format,
  onFormatChange,
  onSelect,
}: {
  assets: AssetRecord[];
  format: FoundationOutputFormat;
  onFormatChange: (format: FoundationOutputFormat) => void;
  onSelect: (index: number) => void;
}) {
  const source = assets[0];
  const outputs = assets.slice(1, 7);
  const formats: { id: FoundationOutputFormat; label: string }[] = [
    { id: "catalog", label: "Catalog" },
    { id: "instagram-post", label: "Instagram Post" },
    { id: "lifestyle-studio", label: "Lifestyle Studio" },
    { id: "editorial", label: "Editorial" },
  ];

  if (!source || outputs.length !== 6) return null;

  return (
    <div
      className={`deck-grid-view deck-grid-view--foundation foundation-format-stage--${format}`}
    >
      <button
        className="foundation-source-card"
        type="button"
        onClick={() => onSelect(0)}
      >
        <span className="foundation-card-label">
          <span>Input / Source product</span>
          <span>01</span>
        </span>
        <DeckSlideMedia asset={source} />
        <span>{getDisplayTitle(source)}</span>
      </button>
      <div className="foundation-output-column">
        <div className="foundation-format-bar" role="group" aria-label="Output format">
          <span>Format:</span>
          {formats.map(({ id, label }) => (
            <button
              className={format === id ? "is-active" : ""}
              type="button"
              key={id}
              aria-pressed={format === id}
              onClick={() => onFormatChange(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="foundation-output-heading">
          GENERATED OUTPUTS (6 ASSETS)
        </div>
        <div className="foundation-output-grid">
          {outputs.map((asset, index) => (
            <button
              className="foundation-output-card"
              type="button"
              key={asset.item.id}
              onClick={() => onSelect(index + 1)}
            >
              <span className="foundation-card-label">
                <span>{getDisplayTitle(asset)}</span>
                <span>{String(index + 2).padStart(2, "0")}</span>
              </span>
              <DeckSlideMedia asset={asset} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const cadPairDefinitions = [
  { id: "study-01", input: "cad-conversion/1.png", output: "cad-conversion/1-1.png" },
  { id: "study-02", input: "cad-conversion/2.jpg", output: "cad-conversion/2-1.png" },
  { id: "study-03a", input: "cad-conversion/3.jpg", output: "cad-conversion/3-1.png" },
  { id: "study-03b", input: "cad-conversion/3.webp", output: "cad-conversion/3-2.png" },
  { id: "study-04", input: "cad-conversion/4.jpeg", output: "cad-conversion/4-1.png" },
  { id: "study-05", input: "cad-conversion/5.webp", output: "cad-conversion/5-1.png" },
  { id: "study-09", input: "cad-conversion/9.jpg", output: "cad-conversion/9-1.png" },
  { id: "study-10", input: "cad-conversion/10.png", output: "cad-conversion/10-1.png" },
  { id: "study-17", input: "cad-conversion/17.jpeg", output: "cad-conversion/17-1.png" },
] as const;

type CadConversionPairData = {
  id: string;
  input: AssetRecord;
  output: AssetRecord;
};

function getCadConversionPairs(category: Category): CadConversionPairData[] {
  return cadPairDefinitions.flatMap((definition) => {
    const input = category.items.find((item) => item.id === definition.input);
    const output = category.items.find((item) => item.id === definition.output);
    if (!input || !output) return [];
    return [{
      id: definition.id,
      input: { category, item: input },
      output: { category, item: output },
    }];
  });
}

const productBrochurePairDefinitions = [
  { id: "f", title: "F Sensor", input: "product-brouchere-image-enhancement/f.png", output: "product-brouchere-image-enhancement/f-sensor.png" },
  { id: "gateway-1", title: "Gateway Sensor", input: "product-brouchere-image-enhancement/gateway-1.jpg", output: "product-brouchere-image-enhancement/gatewat-sensor.png" },
  { id: "gateway", title: "Gateway Sensor 1", input: "product-brouchere-image-enhancement/gateway.jpg", output: "product-brouchere-image-enhancement/gateway-sensor-1.png" },
  { id: "iq", title: "IQ Sensor", input: "product-brouchere-image-enhancement/iq.jpg", output: "product-brouchere-image-enhancement/iq-sensor.png" },
  { id: "iq-pro", title: "IQ Pro Sensor", input: "product-brouchere-image-enhancement/iq-pro.jpg", output: "product-brouchere-image-enhancement/iq-pro-sensor.png" },
  { id: "iq-pro-2", title: "IQ Pro Sensor 1", input: "product-brouchere-image-enhancement/iq-pro-2.jpg", output: "product-brouchere-image-enhancement/iq-pro-sensor-1.png" },
  { id: "l", title: "L Sensor", input: "product-brouchere-image-enhancement/l.jpg", output: "product-brouchere-image-enhancement/l-sensor.png" },
  { id: "l-1", title: "L Sensor 1", input: "product-brouchere-image-enhancement/l-1.jpg", output: "product-brouchere-image-enhancement/l-sensor-1.png" },
  { id: "so", title: "SO Sensor", input: "product-brouchere-image-enhancement/so.jpg", output: "product-brouchere-image-enhancement/so-sensor.png" },
  { id: "so-1", title: "SO Sensor 1", input: "product-brouchere-image-enhancement/so-1.jpg", output: "product-brouchere-image-enhancement/so-sensor-1.png" },
] as const;

type ProductBrochurePairData = {
  id: string;
  title: string;
  input: AssetRecord;
  output: AssetRecord;
};

function getProductBrochurePairs(category: Category): ProductBrochurePairData[] {
  return productBrochurePairDefinitions.map((definition) => {
    const input = category.items.find((item) => item.id === definition.input);
    const output = category.items.find((item) => item.id === definition.output);
    if (!input || !output) {
      throw new Error(`Missing product brochure asset for pair "${definition.id}".`);
    }
    return {
      id: definition.id,
      title: definition.title,
      input: { category, item: input },
      output: { category, item: output },
    };
  });
}

function CadConversionPair({
  pair,
  onSelect,
  eager = false,
}: {
  pair: CadConversionPairData;
  onSelect?: () => void;
  eager?: boolean;
}) {
  const [converted, setConverted] = useState(false);

  return (
    <article className={`cad-conversion-pair${converted ? " is-converted" : ""}`}>
      <button
        className="cad-pair-image"
        type="button"
        onClick={onSelect}
        aria-label={`Open ${getDisplayTitle(pair.input)} input and CAD output`}
      >
        <span className="cad-pair-label">INPUT / 3D RENDER</span>
        <DeckSlideMedia asset={pair.input} eager={eager} />
      </button>
      <div className="cad-pair-bridge">
        <span aria-hidden="true" />
        <button
          type="button"
          className="cad-convert-button"
          onClick={() => setConverted((current) => !current)}
          aria-pressed={converted}
        >
          {converted ? "Converted" : "Convert to CAD"}
          <ArrowRight size={14} />
        </button>
        <span aria-hidden="true" />
      </div>
      <button
        className="cad-pair-image cad-pair-image--output"
        type="button"
        onClick={onSelect}
        aria-label={`Open ${getDisplayTitle(pair.output)} CAD output`}
      >
        <span className="cad-pair-label">OUTPUT / CAD DRAFTING</span>
        <DeckSlideMedia asset={pair.output} eager={eager} />
        {converted && <span className="cad-blueprint-scan" aria-hidden="true" />}
      </button>
    </article>
  );
}

function ProductBrochurePair({
  pair,
  eager = false,
  onSelect,
}: {
  pair: ProductBrochurePairData;
  eager?: boolean;
  onSelect?: () => void;
}) {
  return (
    <article className="product-brochure-pair">
      <button
        className="brochure-pair-image"
        type="button"
        onClick={onSelect}
        disabled={!onSelect}
        aria-label={`Open raw ${pair.title} photo and brochure output`}
      >
        <span className="brochure-pair-label">Input / Raw hardware photo</span>
        <DeckSlideMedia asset={pair.input} eager={eager} />
      </button>
      <div className="brochure-pair-bridge">
        <span aria-hidden="true" />
        <span className="brochure-enhance-pill">
          Enhance to Brochure <ArrowRight size={14} />
        </span>
        <span aria-hidden="true" />
      </div>
      <button
        className="brochure-pair-image brochure-pair-image--output"
        type="button"
        onClick={onSelect}
        disabled={!onSelect}
        aria-label={`Open ${pair.title} AI brochure card`}
      >
        <span className="brochure-pair-label">Output / AI brochure card</span>
        <DeckSlideMedia asset={pair.output} eager={eager} />
      </button>
    </article>
  );
}

function DeckMockupThumbnail({
  asset,
  eager = false,
}: {
  asset: AssetRecord;
  eager?: boolean;
}) {
  const kind = getContextualMockupKind(asset);
  if (!kind) return <DeckThumbnail asset={asset} eager={eager} />;

  const carouselAssets = getInstagramCarouselAssets(asset);
  const carouselIndex = carouselAssets.findIndex(
    (entry) => entry.item.id === asset.item.id,
  );
  const carouselPreview =
    carouselIndex > 0
      ? [...carouselAssets.slice(carouselIndex), ...carouselAssets.slice(0, carouselIndex)].slice(0, 3)
      : carouselAssets.slice(0, 3);
  const adAssets = getAdPlacementAssets(asset).slice(0, 3);

  if (kind === "instagram" && carouselPreview.length > 1) {
    return (
      <span className="deck-thumb-mockup deck-thumb-mockup--carousel">
        <span className="deck-thumb-carousel-strip">
          {carouselPreview.map((slide, index) => (
            <span
              className={`deck-thumb-carousel-panel${index === 0 ? " is-phone" : ""}`}
              key={slide.item.id}
            >
              {index === 0 && (
                <span className="deck-thumb-phone-status">10:08 · ●●●</span>
              )}
              <span className="deck-thumb-panel-media">
                <DeckThumbnail asset={slide} eager={eager} />
              </span>
            </span>
          ))}
        </span>
        <span className="deck-thumb-carousel-label">
          Instagram carousel · {carouselAssets.length} slides
        </span>
      </span>
    );
  }

  if (kind === "ad" && asset.item.type === "image" && adAssets.length > 1) {
    return (
      <span className="deck-thumb-mockup deck-thumb-mockup--ad">
        <span className="deck-thumb-ad-label">Sponsored · Responsive placements</span>
        <span className="deck-thumb-device-stage">
          {adAssets.map((placement, index) => (
            <span
              className={`deck-thumb-device deck-thumb-device--${index + 1}`}
              key={placement.item.id}
            >
              <span className="deck-thumb-device-label">
                {["Desktop", "Tablet", "Mobile"][index]}
              </span>
              <span className="deck-thumb-device-screen">
                <DeckThumbnail asset={placement} eager={eager} />
              </span>
            </span>
          ))}
        </span>
      </span>
    );
  }

  return (
    <span className={`deck-thumb-mockup deck-thumb-mockup--${kind}`}>
      {kind === "instagram" || kind === "linkedin" ? (
        <span className="deck-thumb-social-header">
          <span className="deck-thumb-avatar">AF</span>
          <span>{kind === "linkedin" ? "Arshath Farwyz" : "arshath.farwyz"}</span>
          <b aria-hidden="true">•••</b>
        </span>
      ) : (
        <span className="deck-thumb-browser-header">
          {kind === "ad" ? "Sponsored · Brand campaign" : "youtube.com / watch"}
        </span>
      )}
      <span className="deck-thumb-single-media">
        <DeckThumbnail asset={asset} eager={eager} />
      </span>
      <span className="deck-thumb-social-footer" aria-hidden="true">
        ♡　◯　↗
      </span>
    </span>
  );
}

function ContextualMockup({
  asset,
  children,
  mediaAssets,
  mediaIndex,
  onMediaSelect,
}: {
  asset: AssetRecord;
  children: ReactNode;
  mediaAssets: AssetRecord[];
  mediaIndex: number;
  onMediaSelect: (asset: AssetRecord) => void;
}) {
  const carouselTouchStartX = useRef<number | null>(null);
  const kind = getContextualMockupKind(asset);
  const [mediaAspectRatios, setMediaAspectRatios] = useState<
    Record<string, number>
  >({});
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (kind !== "ad" && kind !== "youtube") return;

    const updateViewportSize = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateViewportSize();
    window.addEventListener("resize", updateViewportSize);
    return () => window.removeEventListener("resize", updateViewportSize);
  }, [kind]);

  if (!kind) return children;
  const isSocial = kind === "instagram" || kind === "linkedin";
  const isAd = kind === "ad";
  const hasNaturalMediaShell = isAd || kind === "youtube";
  const hasMediaTrack =
    (isSocial || hasNaturalMediaShell) && mediaAssets.length > 0;
  const hasMediaNavigation = hasMediaTrack && mediaAssets.length > 1;
  const activeMedia = mediaAssets[mediaIndex] ?? asset;
  const isStory =
    isSocial && asset.item.subcategory?.toLowerCase().includes("story");
  const mediaAspectRatio =
    mediaAspectRatios[activeMedia.item.id] ?? 16 / 9;
  const mediaPresentationWidth =
    hasNaturalMediaShell &&
    viewportSize.width > 0 &&
    viewportSize.height > 0
      ? Math.min(
          820,
          viewportSize.width - 48,
          Math.max(280, viewportSize.height - 195) * mediaAspectRatio,
        )
      : undefined;

  const selectMediaOffset = (offset: -1 | 1) => {
    if (!hasMediaNavigation) return;
    onMediaSelect(
      mediaAssets[
        (mediaIndex + offset + mediaAssets.length) % mediaAssets.length
      ],
    );
  };
  const recordAspectRatio = (assetId: string, aspectRatio: number) => {
    if (!Number.isFinite(aspectRatio) || aspectRatio <= 0) return;
    setMediaAspectRatios((current) =>
      current[assetId] === aspectRatio
        ? current
        : { ...current, [assetId]: aspectRatio },
    );
  };

  return (
    <article
      className={`context-mockup context-mockup--${kind}${isSocial ? " context-mockup--native-social" : ""}${hasNaturalMediaShell ? " context-mockup--natural-ratio" : ""}${isStory ? " context-mockup--story" : ""}`}
      style={mediaPresentationWidth ? { width: `${mediaPresentationWidth}px` } : undefined}
    >
      {kind === "instagram" && (
        <header className="mockup-social-header">
          <span className="mockup-avatar">AF</span>
          <span>
            <strong>arshath.farwyz</strong>
            <small>Creative studio · Original audio</small>
          </span>
          <b aria-hidden="true">•••</b>
        </header>
      )}
      {kind === "linkedin" && (
        <>
          <header className="mockup-social-header mockup-linkedin-header">
            <span className="mockup-avatar">AF</span>
            <span>
              <strong>Arshath Farwyz</strong>
              <small>AI Creative Engineer · 1st</small>
            </span>
            <b aria-hidden="true">•••</b>
          </header>
          <p className="mockup-linkedin-caption">
            Building visual systems where creative direction meets applied AI.
          </p>
        </>
      )}
      {kind === "youtube" && (
        <header className="mockup-browser-bar">
          <span aria-hidden="true">● ● ●</span>
          <span>youtube.com / watch</span>
        </header>
      )}
      {kind === "ad" && (
        <header className="mockup-ad-header">
          <span className="mockup-avatar">A</span>
          <span>
            <strong>Brand campaign</strong>
            <small>Sponsored · Instagram</small>
          </span>
        </header>
      )}
      <div
        className={`context-mockup-media${isSocial ? " context-mockup-media--social" : ""}${hasMediaTrack ? " context-mockup-media--carousel" : ""}${hasNaturalMediaShell ? " context-mockup-media--natural-ratio" : ""}${isStory ? " context-mockup-media--story" : ""}`}
        style={hasNaturalMediaShell ? { aspectRatio: mediaAspectRatio } : undefined}
        onTouchStart={(event) => {
          carouselTouchStartX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const startX = carouselTouchStartX.current;
          carouselTouchStartX.current = null;
          const endX = event.changedTouches[0]?.clientX;
          if (startX === null || endX === undefined || !hasMediaNavigation) return;
          if (startX - endX > 40) selectMediaOffset(1);
          if (endX - startX > 40) selectMediaOffset(-1);
        }}
        onTouchCancel={() => {
          carouselTouchStartX.current = null;
        }}
      >
        {hasMediaTrack ? (
          <div
            className="mockup-carousel-track"
            style={{ transform: `translateX(-${mediaIndex * 100}%)` }}
          >
            {mediaAssets.map((mediaAsset, index) => (
              <div className="mockup-carousel-slide" key={mediaAsset.item.id}>
                <DeckSlideMedia
                  asset={mediaAsset}
                  eager
                  muted={isAd}
                  autoPlay={index === mediaIndex}
                  managePlayback={hasNaturalMediaShell}
                  onAspectRatioChange={
                    hasNaturalMediaShell
                      ? (aspectRatio) =>
                          recordAspectRatio(mediaAsset.item.id, aspectRatio)
                      : undefined
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          children
        )}
        {hasMediaNavigation && (
          <>
            <span className="mockup-carousel-counter" aria-live="polite">
              {mediaIndex + 1} / {mediaAssets.length}
            </span>
            <button
              className="mockup-carousel-arrow mockup-carousel-arrow--previous"
              type="button"
              aria-label={isAd ? "Previous ad creative" : "Previous carousel slide"}
              onClick={() => selectMediaOffset(-1)}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              className="mockup-carousel-arrow mockup-carousel-arrow--next"
              type="button"
              aria-label={isAd ? "Next ad creative" : "Next carousel slide"}
              onClick={() => selectMediaOffset(1)}
            >
              <ArrowRight size={15} />
            </button>
          </>
        )}
      </div>
      {isSocial && (
        <>
          <footer className="mockup-instagram-actions">
            <span>
              <Heart size={19} />
              <MessageCircle size={18} />
              <Share2 size={18} />
            </span>
            {hasMediaNavigation ? (
              <span className="mockup-carousel-dots" role="group" aria-label="Carousel slides">
                {mediaAssets.map((entry, index) => (
                  <button
                    className={index === mediaIndex ? "is-active" : ""}
                    key={entry.item.id}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={index === mediaIndex ? "true" : undefined}
                    onClick={() => onMediaSelect(entry)}
                  />
                ))}
              </span>
            ) : (
              <span />
            )}
            <Bookmark size={18} />
          </footer>
          {kind === "instagram" && (
            <p className="mockup-instagram-caption">
              <strong>arshath.farwyz</strong> A study in visual storytelling.
            </p>
          )}
        </>
      )}
      {kind === "ad" && (
        <footer className="mockup-ad-cta">
          <span>Discover the collection</span>
          <strong>Learn more <ArrowUpRight size={13} /></strong>
        </footer>
      )}
    </article>
  );
}

function FeaturedCollectionGallery({
  category,
  onSelect,
}: {
  category: Category;
  onSelect: (index: number) => void;
}) {
  const plan = featuredCollectionPlans[category.slug];
  const [muted, setMuted] = useState(true);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  if (!plan) return null;

  const finalOutput = category.items.find(
    (item) => item.id === plan.finalOutputId,
  );
  const supportingAssets = plan.supportingAssetIds.flatMap((id) => {
    const item = category.items.find((entry) => entry.id === id);
    return item ? [{ category, item }] : [];
  });
  const featuredIds = new Set([plan.finalOutputId, ...plan.supportingAssetIds]);
  const additionalAssets = category.items
    .filter((item) => !featuredIds.has(item.id))
    .map((item) => ({ category, item }));

  if (!finalOutput) return null;

  const finalAsset = { category, item: finalOutput };
  const toggleMuted = () => setMuted((current) => !current);

  return (
    <div className="featured-collection-gallery">
      <div className="featured-collection-top">
        <article className="featured-final-output">
          <div className="featured-block-heading">
            <span>FINAL / COMPILED OUTPUT</span>
            <strong>{getDisplayTitle(finalAsset)}</strong>
          </div>
          <div className="featured-final-video-wrap">
            {videoUnavailable ? (
              <div
                className="featured-video-fallback"
                style={{
                  backgroundImage: `url("${getVideoPosterUrl(finalOutput)}")`,
                }}
              >
                <a href={finalOutput.url} target="_blank" rel="noreferrer">
                  Open final video <ExternalLink size={15} />
                </a>
              </div>
            ) : (
              <video
                src={getVideoPreviewUrl(finalOutput.url)}
                poster={getVideoPosterUrl(finalOutput)}
                autoPlay
                loop
                muted={muted}
                playsInline
                preload="metadata"
                onError={() => setVideoUnavailable(true)}
                onClick={toggleMuted}
                aria-label={`${getDisplayTitle(finalAsset)} final compiled video`}
              />
            )}
            {!videoUnavailable && (
              <button
                className="featured-audio-toggle"
                type="button"
                aria-pressed={!muted}
                onClick={toggleMuted}
              >
                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                {muted ? "Click to unmute" : "Sound on · click to mute"}
              </button>
            )}
          </div>
        </article>

        <section className="featured-supporting-assets" aria-label={plan.supportingTitle}>
          <div className="featured-block-heading">
            <span>INPUT / SUPPORTING MEDIA</span>
            <strong>{plan.supportingTitle}</strong>
            <p>{plan.supportingNote}</p>
          </div>
          <div className="featured-input-grid">
            {supportingAssets.map((asset) => {
              const index = category.items.findIndex(
                (item) => item.id === asset.item.id,
              );
              return (
                <button
                  className="featured-input-card"
                  type="button"
                  key={asset.item.id}
                  onClick={() => onSelect(index)}
                  aria-label={`Open ${getDisplayTitle(asset)} in slide view`}
                >
                  <span className="featured-input-thumb">
                    <DeckMockupThumbnail asset={asset} />
                  </span>
                  <span className="featured-input-caption">
                    <strong>{getDisplayTitle(asset)}</strong>
                    <span>
                      {category.slug ===
                      "food-product-ai-ad-and-content-writing-and-generation"
                        ? "AI-generated input clip"
                        : asset.item.type === "video"
                          ? "Additional edit"
                          : "Source frame"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {additionalAssets.length > 0 && (
        <section className="featured-additional-assets" aria-label="More collection assets">
          <div className="featured-block-heading">
            <span>MORE FROM THIS COLLECTION</span>
          </div>
          <div className="featured-extra-grid">
            {additionalAssets.map((asset) => {
              const index = category.items.findIndex(
                (item) => item.id === asset.item.id,
              );
              return (
                <button
                  className="deck-grid-item"
                  type="button"
                  key={asset.item.id}
                  onClick={() => onSelect(index)}
                >
                  <span className="deck-grid-thumb">
                    <DeckMockupThumbnail asset={asset} />
                  </span>
                  <span className="deck-grid-caption">
                    <strong>{getDisplayTitle(asset)}</strong>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function ProjectDeckViewer({
  category,
  onClose,
}: {
  category: Category;
  onClose: () => void;
}) {
  const subcategories = category.subcategories ?? [];
  const isCadCollection = category.slug === "cad-conversion";
  const isProductBrochureCollection =
    category.slug === "product-brouchere-image-enhancement";
  const isFoundationCollection =
    category.slug === "cosmetics-foundation-catalogue-asset-creations-per-skus";
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    () =>
      isFoundationCollection
        ? (subcategories[0] ?? null)
        : null,
  );
  const [slideIndex, setSlideIndex] = useState(0);
  const [carouselView, setCarouselView] = useState<{
    anchorId: string;
    index: number;
  } | null>(null);
  const [view, setView] = useState<DeckView>("grid");
  const [foundationFormat, setFoundationFormat] =
    useState<FoundationOutputFormat>("catalog");
  const cadPairs = useMemo(
    () => (isCadCollection ? getCadConversionPairs(category) : []),
    [category, isCadCollection],
  );
  const productBrochurePairs = useMemo(
    () =>
      isProductBrochureCollection ? getProductBrochurePairs(category) : [],
    [category, isProductBrochureCollection],
  );
  const visibleItems = useMemo(
    () =>
      category.items.filter(
        (item) =>
          !(isCadCollection && item.id === "cad-conversion/7.png") &&
          (!selectedSubcategory ||
            subcategoryIncludes(item.subcategory, selectedSubcategory)),
      ),
    [category.items, isCadCollection, selectedSubcategory],
  );
  const foundationCatalogItems = useMemo(() => {
    if (!isFoundationCollection || !selectedSubcategory) return [];
    const shadeNumber = selectedSubcategory.match(/shade-(\d+)$/i)?.[1];
    if (!shadeNumber) return [];
    const source = category.items.find(
      (item) =>
        item.subcategory === null &&
        item.id.toLowerCase().endsWith(`shade-${shadeNumber}.jpg`),
    );
    const outputs = category.items
      .filter((item) => item.subcategory === selectedSubcategory)
      .filter((item) => !/-studio\.[^.]+$/i.test(item.id))
      .sort((left, right) => left.id.localeCompare(right.id, undefined, { numeric: true }))
      .slice(0, 6);
    return source && outputs.length === 6
      ? [source, ...outputs].map((item) => ({ category, item }))
      : [];
  }, [
    category,
    isFoundationCollection,
    selectedSubcategory,
  ]);
  const slideItems = useMemo(
    () =>
      isFoundationCollection && foundationCatalogItems.length === 7
        ? foundationCatalogItems.map(({ item }) => item)
        : visibleItems,
    [foundationCatalogItems, isFoundationCollection, visibleItems],
  );
  const slideCount = isCadCollection
    ? cadPairs.length
    : isProductBrochureCollection
      ? productBrochurePairs.length
      : slideItems.length;
  const safeIndex = Math.min(slideIndex, Math.max(slideCount - 1, 0));
  const activeItem = isCadCollection
    ? cadPairs[safeIndex]?.input.item
    : isProductBrochureCollection
      ? productBrochurePairs[safeIndex]?.input.item
      : slideItems[safeIndex];
  const cadPair = isCadCollection ? cadPairs[safeIndex] : undefined;
  const productBrochurePair = isProductBrochureCollection
    ? productBrochurePairs[safeIndex]
    : undefined;
  const currentAsset = activeItem ? { category, item: activeItem } : null;
  const mediaAssets = currentAsset
    ? getContextualMediaSlides(currentAsset)
    : [];
  const baseMediaIndex = currentAsset
    ? mediaAssets.findIndex((asset) => asset.item.id === currentAsset.item.id)
    : -1;
  const mediaIndex =
    currentAsset && carouselView?.anchorId === currentAsset.item.id
      ? carouselView.index
      : baseMediaIndex;
  const currentMockupKind = currentAsset
    ? getContextualMockupKind(currentAsset)
    : null;
  const isSocialMockup =
    currentMockupKind === "instagram" || currentMockupKind === "linkedin";
  const isAdMockup = currentMockupKind === "ad";
  const isStationaryMediaMockup =
    isSocialMockup || isAdMockup || currentMockupKind === "youtube";
  const selectedItemId = activeItem?.id;
  const moveSlide = useCallback(
    (direction: -1 | 1) => {
      const selectedItem = category.items.find(
        (item) => item.id === selectedItemId,
      );
      if (selectedItem) {
        const selectedAsset = {
          category,
          item: selectedItem,
        };
        const selectedKind = getContextualMockupKind(selectedAsset);
        if (
          selectedKind === "instagram" ||
          selectedKind === "linkedin" ||
          selectedKind === "ad" ||
          selectedKind === "youtube"
        ) {
          const selectedSlides = getContextualMediaSlides(selectedAsset);
          const selectedIndex = selectedSlides.findIndex(
            (asset) => asset.item.id === selectedItem.id,
          );
          if (selectedSlides.length > 1 && selectedIndex >= 0) {
            setCarouselView((current) => ({
              anchorId: selectedItem.id,
              index:
                ((current?.anchorId === selectedItem.id
                  ? current.index
                  : selectedIndex) +
                  direction +
                  selectedSlides.length) %
                selectedSlides.length,
            }));
          }
          return;
        }
      }
      if (slideCount < 2) return;
      setSlideIndex((current) => {
        return (current + direction + slideCount) % slideCount;
      });
    },
    [category, selectedItemId, slideCount],
  );

  useEffect(() => {
    if (view !== "slide" || slideCount < 2) return;
    const neighborImages = isCadCollection
      ? [
          cadPairs[(safeIndex - 1 + slideCount) % slideCount]?.input.item,
          cadPairs[(safeIndex - 1 + slideCount) % slideCount]?.output.item,
          cadPairs[(safeIndex + 1) % slideCount]?.input.item,
          cadPairs[(safeIndex + 1) % slideCount]?.output.item,
        ]
      : isProductBrochureCollection
        ? [
            productBrochurePairs[
              (safeIndex - 1 + slideCount) % slideCount
            ]?.input.item,
            productBrochurePairs[
              (safeIndex - 1 + slideCount) % slideCount
            ]?.output.item,
            productBrochurePairs[(safeIndex + 1) % slideCount]?.input.item,
            productBrochurePairs[(safeIndex + 1) % slideCount]?.output.item,
          ]
        : [
            slideItems[(safeIndex - 1 + slideCount) % slideCount],
            slideItems[(safeIndex + 1) % slideCount],
          ];

    neighborImages.forEach((item) => {
      if (item?.type !== "image") return;
      const image = new window.Image();
      image.decoding = "sync";
      image.src = encodeURI(item.url);
    });
  }, [
    cadPairs,
    isCadCollection,
    isProductBrochureCollection,
    productBrochurePairs,
    safeIndex,
    slideCount,
    slideItems,
    view,
  ]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (view === "slide" && event.key === "ArrowLeft") moveSlide(-1);
      if (view === "slide" && event.key === "ArrowRight") moveSlide(1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [moveSlide, onClose, view]);

  const selectSubcategory = (value: string | null) => {
    setSelectedSubcategory(value);
    setSlideIndex(0);
    setCarouselView(null);
  };

  return (
    <motion.div
      className="deck-viewer-scrim"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        className={`deck-viewer${subcategories.length === 0 ? " deck-viewer--flat" : ""}${isCadCollection || isProductBrochureCollection ? " deck-viewer--paired" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${getCategoryDisplayTitle(category)} project deck`}
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
      >
        <header className="deck-viewer-topbar">
          <div className="deck-viewer-title">
            <span className="eyebrow">
              {String(categories.indexOf(category) + 1).padStart(2, "0")} /
            </span>
            <h2>{getCategoryDisplayTitle(category)}</h2>
          </div>
          {subcategories.length > 0 && (
            <nav className="deck-folder-tabs" aria-label="Filter collection folders">
              <button
                className={!selectedSubcategory ? "is-active" : ""}
                type="button"
                onClick={() => selectSubcategory(null)}
              >
                All
              </button>
              {subcategories.map((subcategory) => (
                <button
                  className={selectedSubcategory === subcategory ? "is-active" : ""}
                  type="button"
                  key={subcategory}
                  onClick={() => selectSubcategory(subcategory)}
                >
                  {formatDeckSubcategory(category, subcategory)}
                </button>
              ))}
            </nav>
          )}
          <div className="deck-viewer-controls">
            <div className="deck-view-toggle" role="group" aria-label="Deck layout">
              <button
                className={view === "slide" ? "is-active" : ""}
                type="button"
                aria-pressed={view === "slide"}
                onClick={() => setView("slide")}
              >
                <Play size={13} /> Slide
              </button>
              <button
                className={view === "grid" ? "is-active" : ""}
                type="button"
                aria-pressed={view === "grid"}
                onClick={() => {
                  setCarouselView(null);
                  setView("grid");
                }}
              >
                <ImageIcon size={13} /> Grid
              </button>
            </div>
            {view === "slide" && (
              <div className="deck-slide-controls">
                <button
                  type="button"
                  onClick={() => moveSlide(-1)}
                  disabled={
                    isStationaryMediaMockup
                      ? mediaAssets.length < 2
                      : slideCount < 2
                  }
                >
                  <ArrowLeft size={14} /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => moveSlide(1)}
                  disabled={
                    isStationaryMediaMockup
                      ? mediaAssets.length < 2
                      : slideCount < 2
                  }
                >
                  Next <ArrowRight size={14} />
                </button>
              </div>
            )}
            <span className="deck-viewer-counter">
              {view === "slide"
                ? isStationaryMediaMockup
                  ? `${String(mediaIndex + 1).padStart(2, "0")} / ${String(mediaAssets.length).padStart(2, "0")}`
                  : `${String(safeIndex + 1).padStart(2, "0")} / ${String(slideCount).padStart(2, "0")}`
                : isProductBrochureCollection
                  ? `${productBrochurePairs.length} pairs`
                  : `${isCadCollection ? cadPairs.length * 2 : visibleItems.length} assets`}
            </span>
            <button
              className="icon-button"
              type="button"
              onClick={onClose}
              aria-label="Close project deck"
            >
              <X size={19} />
            </button>
          </div>
        </header>

        {view === "slide" ? (
          <div className="deck-slide-body">
            <div
              className={`deck-slide-stage deck-coverflow${isCadCollection ? " deck-coverflow--cad" : ""}${isProductBrochureCollection ? " deck-coverflow--brochure" : ""}${isStationaryMediaMockup ? " deck-coverflow--media" : ""}`}
            >
              {currentAsset && (
                <div
                  className={`deck-coverflow-card deck-coverflow-card--current${isCadCollection ? " deck-coverflow-card--cad" : ""}${isProductBrochureCollection ? " deck-coverflow-card--brochure" : ""}${isStationaryMediaMockup ? " deck-coverflow-card--stationary-mockup" : ""}${!isCadCollection && !isProductBrochureCollection && !isSocialMockup && (currentAsset.item.type === "image" || currentAsset.item.type === "video") ? " deck-coverflow-card--natural-media" : ""}`}
                  key={currentAsset.item.id}
                  aria-current="true"
                  aria-label={getDisplayTitle(currentAsset)}
                >
                  {isCadCollection && cadPair ? (
                    <CadConversionPair pair={cadPair} eager />
                  ) : isProductBrochureCollection && productBrochurePair ? (
                    <ProductBrochurePair pair={productBrochurePair} eager />
                  ) : (
                    <ContextualMockup
                      asset={currentAsset}
                      mediaAssets={mediaAssets}
                      mediaIndex={mediaIndex}
                      onMediaSelect={(mediaAsset) => {
                        const index = mediaAssets.findIndex(
                          (item) => item.item.id === mediaAsset.item.id,
                        );
                        if (index >= 0) {
                          setCarouselView({
                            anchorId: currentAsset.item.id,
                            index,
                          });
                        }
                      }}
                    >
                      <DeckSlideMedia
                        asset={currentAsset}
                        eager
                        muted={isAdMockup}
                      />
                    </ContextualMockup>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : isCadCollection ? (
          <div className="deck-grid-view deck-grid-view--cad">
            {cadPairs.map((pair, index) => (
              <CadConversionPair
                pair={pair}
                key={pair.id}
                onSelect={() => {
                  setSlideIndex(index);
                  setView("slide");
                }}
              />
            ))}
          </div>
        ) : isProductBrochureCollection ? (
          <div className="deck-grid-view deck-grid-view--brochure">
            {productBrochurePairs.map((pair, index) => (
              <ProductBrochurePair
                pair={pair}
                eager
                key={pair.id}
                onSelect={() => {
                  setSlideIndex(index);
                  setView("slide");
                }}
              />
            ))}
          </div>
        ) : isFoundationCollection && foundationCatalogItems.length === 7 ? (
          <FoundationCatalogShowcase
            assets={foundationCatalogItems}
            format={foundationFormat}
            onFormatChange={setFoundationFormat}
            onSelect={(index) => {
              setSlideIndex(index);
              setView("slide");
            }}
          />
        ) : featuredCollectionPlans[category.slug] && !selectedSubcategory ? (
          <div className="deck-grid-view deck-grid-view--featured">
            <FeaturedCollectionGallery
              category={category}
              onSelect={(index) => {
                setSlideIndex(index);
                setView("slide");
              }}
            />
          </div>
        ) : (
          <div className="deck-grid-view">
            {visibleItems.map((item, index) => {
              const asset = { category, item };
              return (
                <button
                  className="deck-grid-item"
                  type="button"
                  key={item.id}
                  onClick={() => {
                    setSlideIndex(index);
                    setView("slide");
                  }}
                >
                  <span className="deck-grid-thumb">
                    <DeckMockupThumbnail asset={asset} />
                  </span>
                  <span className="deck-grid-caption">
                    <strong>{getDisplayTitle(asset)}</strong>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

      </motion.section>
    </motion.div>
  );
}

function Lightbox({
  asset,
  onClose,
  onMove,
}: {
  asset: AssetRecord;
  onClose: () => void;
  onMove: (direction: -1 | 1) => void;
}) {
  const title = getDisplayTitle(asset);
  const index = getAssetIndex(asset);
  const [imageUnavailable, setImageUnavailable] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onMove(-1);
      if (event.key === "ArrowRight") onMove(1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, onMove]);

  return (
    <motion.div
      className="lightbox-scrim"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={`${getCategoryDisplayTitle(asset.category)} / ${title}`}
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.985 }}
      >
        <header className="lightbox-head">
          <div>
            <span className="eyebrow">
              Portfolio / {getCategoryDisplayTitle(asset.category)}
            </span>
            <strong>{title}</strong>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
          >
            <X size={20} />
          </button>
        </header>
        <div className="lightbox-stage">
          {asset.item.type === "image" ? (
            imageUnavailable ? (
              <div className="lightbox-fallback">
                <ImageIcon size={40} />
                <p>Preview unavailable</p>
                <a href={asset.item.url} target="_blank" rel="noreferrer">
                  Open original image <ExternalLink size={15} />
                </a>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="lightbox-image"
                src={asset.item.url}
                alt={`${title} — ${getCategoryDisplayTitle(asset.category)}`}
                onError={() => setImageUnavailable(true)}
              />
            )
          ) : asset.item.type === "video" ? (
            <video
              className="lightbox-video"
              src={getVideoPreviewUrl(asset.item.url)}
              poster={getVideoPosterUrl(asset.item)}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          ) : asset.item.extension === ".pdf" ? (
            <iframe
              className="lightbox-pdf"
              src={`${asset.item.url}#view=FitH`}
              title={title}
            />
          ) : (
            <div className="lightbox-fallback">
              <FileText size={42} />
              <p>{title}</p>
              <a href={asset.item.url} target="_blank" rel="noreferrer">
                Open document <ExternalLink size={15} />
              </a>
            </div>
          )}
        </div>
        <footer className="lightbox-meta">
          <div>
            <span>{getCategoryDisplayTitle(asset.category)}</span>
            {asset.item.subcategory && (
              <span>{formatSubcategory(asset.item.subcategory)}</span>
            )}
          </div>
          <span className="lightbox-count">
            {String(index + 1).padStart(3, "0")} /{" "}
            {String(totalAssets).padStart(3, "0")}
          </span>
          <div className="lightbox-arrows">
            <button
              className="icon-button"
              type="button"
              onClick={() => onMove(-1)}
              aria-label="Previous asset"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              className="icon-button"
              type="button"
              onClick={() => onMove(1)}
              aria-label="Next asset"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </footer>
      </motion.section>
    </motion.div>
  );
}

function HeroRevealLine({
  text,
  delay,
  reducedMotion,
  ready,
}: {
  text: string;
  delay: number;
  reducedMotion: boolean;
  ready: boolean;
}) {
  return (
    <span className="hero-line-mask">
      <motion.span
        initial={reducedMotion ? false : { y: "105%" }}
        animate={{ y: ready || reducedMotion ? "0%" : "105%" }}
        transition={{
          duration: reducedMotion ? 0 : 0.88,
          delay: reducedMotion ? 0 : delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {text}
      </motion.span>
    </span>
  );
}

function BenchmarkClipThumbnail({ asset }: { asset: AssetRecord }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const playPreview = () => {
    void videoRef.current?.play().catch((error: unknown) => {
      console.warn("Benchmark thumbnail playback failed.", error);
    });
  };
  const pausePreview = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <video
      ref={videoRef}
      src={getVideoPreviewUrl(asset.item.url)}
      poster={getVideoPosterUrl(asset.item)}
      muted
      loop
      playsInline
      preload="none"
      onMouseEnter={playPreview}
      onMouseLeave={pausePreview}
      aria-hidden="true"
    />
  );
}

function BenchmarkFunnelNode({
  asset,
  pruned,
  onSelect,
  livePreview = false,
  pulse = false,
  pulseDelay,
}: {
  asset: AssetRecord;
  pruned: boolean;
  onSelect: (asset: AssetRecord) => void;
  livePreview?: boolean;
  pulse?: boolean;
  pulseDelay?: string;
}) {
  return (
    <button
      className={`benchmark-funnel-node${pruned ? " is-pruned" : ""}${pulse ? " benchmark-funnel-node--pulse" : ""}`}
      type="button"
      onClick={() => onSelect(asset)}
      aria-label={`Inspect ${getBenchmarkNodeLabel(asset)} video and metrics`}
      style={pulseDelay ? { animationDelay: pulseDelay } : undefined}
    >
      <span className="benchmark-node-preview">
        {livePreview ? (
          <BenchmarkClipThumbnail asset={asset} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getVideoPosterUrl(asset.item)}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </span>
      <span className="benchmark-node-copy">
        <strong>{getBenchmarkNodeLabel(asset)}</strong>
        <small>{pruned ? "Filtered out" : "Inspect output"}</small>
      </span>
    </button>
  );
}

function VideoBenchmarkSection({
  assets,
  sourceAsset,
  reducedMotion,
  onOpenAsset,
}: {
  assets: AssetRecord[];
  sourceAsset: AssetRecord | undefined;
  reducedMotion: boolean;
  onOpenAsset: (asset: AssetRecord) => void;
}) {
  const [selectedAssetId, setSelectedAssetId] = useState(
    () =>
      assets.find((asset) => asset.item.title.toLowerCase() === "kling")?.item
        .id ?? assets[0]?.item.id ?? "",
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const [promptExpanded, setPromptExpanded] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  const selectedAsset =
    assets.find((asset) => asset.item.id === selectedAssetId) ?? assets[0];
  const visualShortlist = visualShortlistKeys.flatMap((key) => {
    const index = getBenchmarkAssetIndex(assets, key);
    return index >= 0 ? [{ asset: assets[index], index }] : [];
  });
  const promptShortlist = promptShortlistKeys.flatMap((key) => {
    const index = getBenchmarkAssetIndex(assets, key);
    return index >= 0 ? [{ asset: assets[index], index }] : [];
  });
  const visualShortlistSet = new Set(
    visualShortlist.map(({ asset }) => asset.item.title.toLowerCase()),
  );
  const promptShortlistSet = new Set(
    promptShortlist.map(({ asset }) => asset.item.title.toLowerCase()),
  );
  const readout = selectedAsset
    ? getBenchmarkReadout(selectedAsset.item)
    : undefined;
  const qualityRows = visualShortlist.map(
    (_, index) =>
      2 +
      Math.round(
        (index * 11) / Math.max(visualShortlist.length - 1, 1),
      ),
  );
  const promptRows = promptShortlist.map(
    (_, index) =>
      4 +
      Math.round((index * 7) / Math.max(promptShortlist.length - 1, 1)),
  );
  const rowCenter = (gridRow: number) => 61.5 + (gridRow - 2) * 46;
  const pulseDelay = (stage: number, index: number) =>
    `${(stage * 1.3 + index * 0.045).toFixed(3)}s`;

  const selectAsset = (asset: AssetRecord) => {
    setSelectedAssetId(asset.item.id);
    setHasInteracted(true);
    onOpenAsset(asset);
  };

  const copyPrompt = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard API is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(benchmarkPromptJson);
      setCopyState("copied");
    } catch (error) {
      console.error("Benchmark prompt copy failed:", error);
      setCopyState("failed");
    }
  };

  const flowPath = (
    startX: number,
    startY: number,
    endX: number,
    endY: number,
  ) =>
    `M ${startX} ${startY} C ${startX + 26} ${startY}, ${
      endX - 26
    } ${endY}, ${endX} ${endY}`;

  const flowEdges = [
    ...assets.map((asset, index) => {
      const shortlistIndex = visualShortlist.findIndex(
        ({ asset: shortlisted }) => shortlisted.item.id === asset.item.id,
      );
      const survives = shortlistIndex >= 0;
      const startY = rowCenter(index + 2);
      return {
        id: `all-${asset.item.id}`,
        d: flowPath(
          260,
          startY,
          survives ? 284 : 276,
          survives ? rowCenter(qualityRows[shortlistIndex]) : startY,
        ),
        pruned: !survives,
        active: selectedAsset?.item.id === asset.item.id,
        winnerPath: asset.item.title.toLowerCase() === "kling",
        stage: 0,
        sequence: index,
      };
    }),
    ...visualShortlist.map(({ asset }, index) => {
      const promptIndex = promptShortlist.findIndex(
        ({ asset: shortlisted }) => shortlisted.item.id === asset.item.id,
      );
      const survives = promptIndex >= 0;
      return {
        id: `quality-${asset.item.id}`,
        d: flowPath(
          474,
          rowCenter(qualityRows[index]),
          survives ? 498 : 490,
          survives ? rowCenter(promptRows[promptIndex]) : rowCenter(qualityRows[index]),
        ),
        pruned: !survives,
        active: selectedAsset?.item.id === asset.item.id,
        winnerPath: asset.item.title.toLowerCase() === "kling",
        stage: 1,
        sequence: index,
      };
    }),
    ...promptShortlist.map(({ asset }, index) => ({
      id: `adherence-${asset.item.id}`,
      d: flowPath(678, rowCenter(promptRows[index]), 702, 314),
      pruned: false,
      active: selectedAsset?.item.id === asset.item.id,
      winnerPath: asset.item.title.toLowerCase() === "kling",
      stage: 2,
      sequence: index,
    })),
  ];

  return (
    <section
      className="benchmark-section"
      id="benchmarks"
      aria-labelledby="benchmark-title"
    >
      <div className="content-shell">
        <motion.div
          className="section-heading"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.65 }}
        >
          <div className="benchmark-heading-copy">
            <p className="eyebrow section-eyebrow">03 / MODEL BENCHMARK</p>
            <h2 id="benchmark-title">One input. Twelve video models.</h2>
          </div>
          <p className="section-intro">
            A controlled R&amp;D comparison for visual fidelity, motion
            coherence, and production readiness.
          </p>
        </motion.div>

        <div className="benchmark-layout">
          <aside className="benchmark-protocol benchmark-input-column">
          <figure className="benchmark-reference">
            <div className="benchmark-reference-visual">
              {sourceAsset ? (
                <SafeAssetImage
                  asset={sourceAsset}
                  alt="Base reference frame used for the video model comparison"
                  sizes="(max-width: 760px) 100vw, 36vw"
                  className="benchmark-reference-image"
                />
              ) : (
                <div className="benchmark-reference-empty">
                  Reference frame unavailable
                </div>
              )}
            </div>
            <figcaption>
              <span>Base reference frame</span>
              <span>Shared input / 01</span>
            </figcaption>
          </figure>
          <div className="benchmark-prompt">
            <div className="benchmark-parameter-note">
              <button
                className="benchmark-json-toggle"
                type="button"
                aria-expanded={promptExpanded}
                onClick={() => setPromptExpanded((expanded) => !expanded)}
              >
                <span>Master prompt &amp; parameters</span>
                  <span>{promptExpanded ? "Collapse JSON" : "Expand JSON"}</span>
              </button>
              {promptExpanded && (
                <div className="benchmark-json-panel">
                  <pre>
                    <code>{benchmarkPromptJson}</code>
                  </pre>
                  <button
                    className="benchmark-json-copy"
                    type="button"
                    onClick={() => void copyPrompt()}
                  >
                    {copyState === "copied" ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}
                    {copyState === "copied"
                      ? "Copied"
                      : copyState === "failed"
                        ? "Copy failed"
                        : "Copy JSON"}
                  </button>
                </div>
              )}
            </div>
            <p className="benchmark-data-note">
              JSON is an illustrative template; the exact historical prompt was
              not recorded. Pricing, latency, and motion ratings are estimates.
            </p>
          </div>
          </aside>
          <div className="benchmark-funnel-column">
            <div className="benchmark-funnel-scroll">
          <div
            className={`benchmark-funnel-canvas${reducedMotion ? "" : " benchmark-funnel-canvas--animated"}`}
          >
            <svg
              className="benchmark-flow-lines"
              viewBox="0 0 1132 588"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {flowEdges.map((edge) => (
                <motion.path
                  className={[
                    `benchmark-flow-edge--stage-${edge.stage + 1}`,
                    edge.pruned ? "is-pruned" : "",
                    edge.winnerPath ? "is-winner-path" : "",
                    edge.active ? "is-active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  d={edge.d}
                  key={edge.id}
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          animationDelay: pulseDelay(edge.stage, edge.sequence),
                        }
                  }
                  initial={
                    reducedMotion ? false : { pathLength: 0, opacity: 0 }
                  }
                  whileInView={{
                    pathLength: 1,
                    opacity: edge.active ? 1 : edge.pruned ? 0.65 : 1,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.75,
                    delay: reducedMotion ? 0 : 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              ))}
            </svg>

            <section className="benchmark-funnel-stage benchmark-funnel-stage--all">
              <h3>
                <span>01</span> All tested models <i>{assets.length}</i>
              </h3>
              {assets.map((asset, index) => {
                return (
                  <div
                    className="benchmark-funnel-node-slot"
                    key={asset.item.id}
                    style={{
                      gridRow: index + 2,
                    }}
                  >
                    <BenchmarkFunnelNode
                      asset={asset}
                      pruned={!visualShortlistSet.has(
                        asset.item.title.toLowerCase(),
                      )}
                      livePreview
                      onSelect={selectAsset}
                      pulse={!reducedMotion}
                      pulseDelay={pulseDelay(0, index)}
                    />
                  </div>
                );
              })}
            </section>

            <section className="benchmark-funnel-stage benchmark-funnel-stage--quality">
              <h3>
                <span>02</span> Visual &amp; motion <i>5</i>
              </h3>
              {visualShortlist.map(({ asset }, index) => (
                <div
                  className="benchmark-funnel-node-slot"
                  key={asset.item.id}
                  style={{ gridRow: qualityRows[index] }}
                >
                  <BenchmarkFunnelNode
                    asset={asset}
                    pruned={!promptShortlistSet.has(
                      asset.item.title.toLowerCase(),
                    )}
                    onSelect={selectAsset}
                    pulse={!reducedMotion}
                    pulseDelay={pulseDelay(1, index)}
                  />
                </div>
              ))}
            </section>

            <section className="benchmark-funnel-stage benchmark-funnel-stage--adherence">
              <h3>
                <span>03</span> Prompt adherence <i>3</i>
              </h3>
              {promptShortlist.map(({ asset }, index) => (
                <div
                  className="benchmark-funnel-node-slot"
                  key={asset.item.id}
                  style={{ gridRow: promptRows[index] }}
                >
                  <BenchmarkFunnelNode
                    asset={asset}
                    pruned={false}
                    onSelect={selectAsset}
                    pulse={!reducedMotion}
                    pulseDelay={pulseDelay(2, index)}
                  />
                </div>
              ))}
            </section>

            <section className="benchmark-funnel-stage benchmark-funnel-stage--winner">
              <h3>
                <span>04</span> Final selection <i>WINNER</i>
              </h3>
              {selectedAsset && readout && (
                <article
                  className={`benchmark-winner-card${reducedMotion ? "" : " benchmark-winner-card--animated"}`}
                  style={
                    reducedMotion
                      ? undefined
                      : { animationDelay: pulseDelay(3, 0) }
                  }
                >
                  <header className="benchmark-winner-heading">
                    <span>
                      {selectedAsset.item.title.toLowerCase() === "kling"
                        ? "TOP PICK"
                        : "COMPARISON PREVIEW"}
                    </span>
                    <h4>{getBenchmarkNodeLabel(selectedAsset)}</h4>
                    <small>
                      {selectedAsset.item.title.toLowerCase() === "kling"
                        ? "Selected after quality and prompt-adherence review"
                        : "Selected model · click another node to compare"}
                    </small>
                  </header>
                  <div className="benchmark-winner-video">
                    <video
                      key={selectedAsset.item.id}
                      src={getVideoPreviewUrl(selectedAsset.item.url)}
                      poster={getVideoPosterUrl(selectedAsset.item)}
                      controls
                      autoPlay={hasInteracted}
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={`${getBenchmarkNodeLabel(selectedAsset)} comparison output`}
                    />
                  </div>
                  <dl className="benchmark-winner-metrics">
                    <div>
                      <dt>Cost / generation</dt>
                      <dd>{readout.cost}</dd>
                    </div>
                    <div>
                      <dt>Latency</dt>
                      <dd>{readout.latency}</dd>
                    </div>
                    <div>
                      <dt>Motion coherence</dt>
                      <dd>{readout.motion}</dd>
                    </div>
                    <div>
                      <dt>Best use case</dt>
                      <dd>{readout.bestUse}</dd>
                    </div>
                  </dl>
                </article>
              )}
            </section>
          </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioExperience() {
  const reducedMotion = useReducedMotion() ?? false;
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const systemsSectionRef = useRef<HTMLElement>(null);
  const [heroIntroComplete, setHeroIntroComplete] = useState(false);
  const enforceHeroPlaybackRate = useCallback(() => {
    if (heroVideoRef.current) heroVideoRef.current.playbackRate = 2;
  }, []);
  const [collectionGroupId, setCollectionGroupId] =
    useState<CollectionGroupId>("all");
  const [selectedDeckSlug, setSelectedDeckSlug] = useState<string | null>(null);
  const [activeAsset, setActiveAsset] = useState<AssetRecord | null>(null);
  const [activeSystemIndex, setActiveSystemIndex] = useState(0);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [avatarUnavailable, setAvatarUnavailable] = useState(false);

  useEffect(() => {
    const revealHero = () => setHeroIntroComplete(true);
    window.addEventListener("portfolio:intro-complete", revealHero);
    if (document.documentElement.dataset.portfolioIntroComplete === "true") {
      revealHero();
    }

    return () =>
      window.removeEventListener("portfolio:intro-complete", revealHero);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    enforceHeroPlaybackRate();
    video.addEventListener("loadedmetadata", enforceHeroPlaybackRate);
    video.addEventListener("canplay", enforceHeroPlaybackRate);
    return () => {
      video.removeEventListener("loadedmetadata", enforceHeroPlaybackRate);
      video.removeEventListener("canplay", enforceHeroPlaybackRate);
    };
  }, [enforceHeroPlaybackRate]);

  const { scrollYProgress: systemsScrollProgress } = useScroll({
    target: systemsSectionRef,
    offset: ["start start", "end end"],
  });
  const systemsProgressScale = useTransform(systemsScrollProgress, [0, 1], [0, 1]);
  useMotionValueEvent(systemsScrollProgress, "change", (progress) => {
    setActiveSystemIndex(
      Math.min(systemBlocks.length - 1, Math.floor(progress * systemBlocks.length)),
    );
  });

  const activeCollectionGroup =
    collectionGroups.find(({ id }) => id === collectionGroupId) ??
    collectionGroups[0];
  const visibleCategories = selectedCollections.filter(({ slug }) =>
    activeCollectionGroup.slugs.includes(slug),
  );
  const selectedDeck =
    categories.find(({ slug }) => slug === selectedDeckSlug) ?? null;

  const closeLightbox = useCallback(() => setActiveAsset(null), []);
  const closeDeck = useCallback(() => setSelectedDeckSlug(null), []);
  const moveLightbox = useCallback((direction: -1 | 1) => {
    setActiveAsset((current) => {
      if (!current) return current;
      const index = getAssetIndex(current);
      return allAssets[(index + direction + allAssets.length) % allAssets.length];
    });
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("arshathfarwyz015@gmail.com");
      setCopyState("copied");
    } catch (error) {
      console.error("Email copy failed:", error);
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2400);
  };

  const revealProps = {
    initial: reducedMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  };

  const getCollectionGroupCount = (slugs: string[]) => {
    return categories.filter(({ slug }) => slugs.includes(slug)).length;
  };

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand-mark" href="#home" aria-label="Arshath Farwyz home">
            ARSHATH FARWYZ
          </a>
          <button
            className="nav-toggle"
            type="button"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileNavOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav
            className={`primary-nav${mobileNavOpen ? " primary-nav--open" : ""}`}
            aria-label="Primary navigation"
          >
            {[
              ["Work", "#work"],
              ["Systems", "#systems"],
              ["Benchmarks", "#benchmarks"],
              ["About", "#about"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                href={href}
                key={href}
                onClick={() => setMobileNavOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className="resume-link"
            href={manifestData.profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section
          className="hero-section"
          id="home"
        >
          {heroVideoAsset && (
            <video
              ref={heroVideoRef}
              className="hero-background-video"
              src={getVideoPreviewUrl(heroVideoAsset.url)}
              poster={getVideoPosterUrl(heroVideoAsset)}
              autoPlay={!reducedMotion}
              loop
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={(event) => {
                event.currentTarget.playbackRate = 2;
              }}
              onCanPlay={enforceHeroPlaybackRate}
              onLoadedData={enforceHeroPlaybackRate}
              aria-hidden="true"
            />
          )}
          <div className="hero-video-vignette" aria-hidden="true" />
          <div className="content-shell hero-layout">
            <div className="hero-copy">
              <h1 className="hero-title">
                {["Designing", "Intelligence.", "Directing", "Motion."].map(
                  (line, index) => (
                    <span className="hero-title-row" key={line}>
                      <HeroRevealLine
                        text={line}
                        delay={0.14 + index * 0.1}
                        reducedMotion={reducedMotion}
                        ready={heroIntroComplete}
                      />
                    </span>
                  ),
                )}
              </h1>
              <p className="hero-description">
                <span>
                  Building generative film, fashion VTON, and brand systems.
                </span>{" "}
                <span>
                  Image-to-CAD workflows from concept to production.
                </span>
              </p>
              <div className="hero-actions">
                <a className="text-link" href="#work">
                  Explore selected work <ArrowRight size={17} />
                </a>
              </div>
            </div>

            <div className="hero-stage" aria-label="Portrait and motion preview">
              <div className="hero-glow" />
              <div className="hero-collage" aria-hidden="true">
                {ambientCollageAssets.map((asset, index) => {
                  const placement = collagePositions[index];
                  if (!placement) return null;

                  return (
                    <motion.span
                      className="hero-collage-card"
                      key={asset.item.id}
                      style={{
                        top: placement.top,
                        left: placement.left,
                        width: placement.width,
                        aspectRatio: placement.ratio,
                        zIndex: placement.layer,
                      }}
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 8, scale: 0.98 }
                      }
                      animate={
                        reducedMotion
                          ? {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              rotate: placement.angle,
                            }
                          : {
                              opacity: 1,
                              scale: 1,
                              y: [0, -6, 0],
                              rotate: [
                                placement.angle,
                                placement.angle + 1.2,
                                placement.angle,
                              ],
                            }
                      }
                      transition={{
                        opacity: {
                          duration: reducedMotion ? 0 : 0.45,
                          delay: reducedMotion ? 0 : index * 0.035,
                        },
                        scale: {
                          duration: reducedMotion ? 0 : 0.45,
                          delay: reducedMotion ? 0 : index * 0.035,
                        },
                        y: {
                          duration: reducedMotion ? 0 : 4.6 + (index % 4) * 0.3,
                          delay: reducedMotion ? 0 : index * 0.035,
                          repeat: reducedMotion ? 0 : Infinity,
                          ease: "easeInOut",
                        },
                        rotate: {
                          duration: reducedMotion ? 0 : 5 + (index % 4) * 0.3,
                          delay: reducedMotion ? 0 : index * 0.035,
                          repeat: reducedMotion ? 0 : Infinity,
                          ease: "easeInOut",
                        },
                      }}
                    >
                      <SafeAssetImage
                        asset={asset}
                        alt=""
                        sizes="(max-width: 760px) 20vw, 12vw"
                        className="hero-collage-image"
                        loading="eager"
                      />
                    </motion.span>
                  );
                })}
              </div>
              <motion.div
                className="hero-portrait-frame"
                animate={reducedMotion ? { y: 0 } : { y: [0, -6, 0] }}
                transition={
                  reducedMotion
                    ? undefined
                    : {
                        duration: 5.2,
                        delay: 0.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              >
                {!avatarUnavailable ? (
                  <Image
                    className="hero-portrait"
                    src={manifestData.profile.avatarUrl}
                    alt="Portrait of Arshath Farwyz"
                    fill
                    priority
                    sizes="(max-width: 760px) 46vw, 23vw"
                    onError={() => setAvatarUnavailable(true)}
                  />
                ) : (
                  <span className="portrait-monogram">AF</span>
                )}
                <span className="portrait-caption">Arshath Farwyz / 2026</span>
              </motion.div>
            </div>
          </div>
          <div className="hero-bottom-line">
            <div className="hero-stat-row">
              <div
                className="hero-stat-track"
                aria-label={`${totalAssets} production assets shipped, 80% faster CAD drafting, 06 VTON and GenAI models, 5L plus catalog price points indexed`}
              >
                {[0, 1].map((copy) => (
                  <div
                    className="hero-stat-group"
                    aria-hidden={copy === 1 ? true : undefined}
                    key={copy}
                  >
                    <span>
                      <strong>{totalAssets}</strong> production assets shipped
                    </span>
                    <span>
                      <strong>80%</strong> faster CAD drafting
                    </span>
                    <span>
                      <strong>06</strong> VTON &amp; GenAI models
                    </span>
                    <span>
                      <strong>5L+</strong> catalog price points indexed
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="kinetic-marquee" aria-label="Creative disciplines">
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy}>
                {marqueeEntries.map(({ label, asset }) => (
                  <span className="marquee-item" key={`${copy}-${label}`}>
                    {asset?.item.type === "image" && (
                      <span className="marquee-thumb">
                        <SafeAssetImage
                          asset={asset}
                          alt=""
                          sizes="62px"
                          className="marquee-image"
                        />
                      </span>
                    )}
                    <strong>{label}</strong>
                    <span className="marquee-star">✳</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <motion.section
          className="work-section collection-deck-section"
          id="work"
          aria-labelledby="work-title"
          {...revealProps}
        >
          <div className="content-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-eyebrow">01 / Selected work</p>
                <h2 id="work-title">A project archive, built to explore.</h2>
              </div>
              <p className="section-intro">
                Fifteen project decks, with the sixteenth source folder
                preserved as a dedicated video-model benchmark.
              </p>
            </div>

            <nav
              className="collection-group-filters"
              aria-label="Filter project collections"
            >
              {collectionGroups.map((entry) => (
                <button
                  className={collectionGroupId === entry.id ? "is-active" : ""}
                  type="button"
                  key={entry.id}
                  aria-pressed={collectionGroupId === entry.id}
                  onClick={() => setCollectionGroupId(entry.id)}
                >
                  {entry.label}
                  <span>({getCollectionGroupCount(entry.slugs)})</span>
                </button>
              ))}
            </nav>

            <div className="collection-index-summary">
              <span>{visibleCategories.length} project decks</span>
              <span>{totalAssets} assets · source folders preserved</span>
            </div>

            <div className="project-deck-grid">
              {visibleCategories.map((category) => (
                <CollectionDeckCard
                  category={category}
                  index={selectedCollections.indexOf(category)}
                  reducedMotion={reducedMotion}
                  key={category.slug}
                  onOpen={(deck) => setSelectedDeckSlug(deck.slug)}
                />
              ))}
            </div>
          </div>
        </motion.section>

        <section
          className="systems-section systems-pinned"
          id="systems"
          ref={systemsSectionRef}
          aria-labelledby="systems-title"
        >
          <div className="systems-sticky-stage">
            <div className="systems-sticky-background" aria-hidden="true">
              <div className="systems-ambient-glow" />
              <span className="systems-watermark">CREATIVE SYSTEMS</span>
            </div>
            <div className="content-shell systems-stage-progress">
              <div className="systems-progress">
                <span>{String(activeSystemIndex + 1).padStart(2, "0")}</span>
                <span className="systems-progress-track">
                  <motion.span style={{ scaleX: systemsProgressScale }} />
                </span>
                <span>04</span>
              </div>
            </div>
          </div>
          <div className="content-shell systems-content">
            <motion.div
              className="section-heading relative z-50 mx-auto mt-20 max-w-7xl border-t border-white/10 px-6 pt-24 pb-10 md:mt-28 md:pt-32 md:pb-12"
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reducedMotion ? 0 : 0.65 }}
            >
              <div>
                <p className="eyebrow section-eyebrow">02 / Creative systems</p>
                <h2 id="systems-title">Built to make.</h2>
              </div>
              <p className="section-intro">
                Automated pipelines, creative engines, and production tools
                built to scale output.
              </p>
            </motion.div>
            <div className="systems-card-stack">
              {systemBlocks.map((system, index) => {
                const proofAssets = system.categorySlugs
                  .map((slug) => getVisualAsset([slug]))
                  .filter((asset): asset is AssetRecord => asset !== undefined)
                  .slice(0, 2);
                return (
                  <motion.article
                    className="system-card system-stack-card"
                    key={system.code}
                    style={{
                      top: `${22 + index * 2}vh`,
                      zIndex: (index + 1) * 10,
                    }}
                    initial={reducedMotion ? false : { opacity: 0, y: 72, scale: 0.985 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.65,
                      delay: reducedMotion ? 0 : index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <div className="system-card-content">
                      <div className="system-card-details">
                        <div className="system-card-head">
                          <span className="system-code">
                            SYS.{system.code}{" "}
                            <span aria-hidden="true">{"//"}</span> {system.title}
                          </span>
                          <span className="system-orbit" aria-hidden="true" />
                        </div>
                        <div className="system-copy">
                          <p className="system-subtitle">{system.subtitle}</p>
                          <h3>{system.title}</h3>
                          <p>{system.summary}</p>
                        </div>
                        <div className="system-metrics">
                          {system.metrics.map((metric) => (
                            <span key={metric}>{metric}</span>
                          ))}
                        </div>
                        <div className="system-tags">
                          {system.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </div>
                      {proofAssets.length > 0 && (
                        <div
                          className={`system-proof-grid${proofAssets.length > 1 ? " system-proof-grid--multi" : ""}`}
                          aria-label={`${system.title} project proofs`}
                        >
                          {proofAssets.map((asset) => (
                        <button
                          className="system-preview"
                          type="button"
                          onClick={() => setActiveAsset(asset)}
                          aria-label={`Open ${getDisplayTitle(asset)} proof for ${system.title}`}
                          key={asset.item.id}
                        >
                          <MediaVisual asset={asset} />
                          <span className="system-proof-caption">
                            <span>{getDisplayTitle(asset)}</span>
                            <span>
                              View proof <ArrowUpRight size={15} />
                            </span>
                          </span>
                        </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {videoBenchmarkCategory && (
          <VideoBenchmarkSection
            assets={videoBenchmarkAssets}
            sourceAsset={videoBenchmarkSource}
            reducedMotion={reducedMotion}
            onOpenAsset={setActiveAsset}
          />
        )}

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="content-shell">
            <div className="section-heading about-heading">
              <div>
                <p className="eyebrow section-eyebrow">04 / Background &amp; craft</p>
                <h2 id="about-title">The person behind the pipeline.</h2>
              </div>
              <p className="section-intro">
                Creative technology shaped by production work, design craft,
                and practical engineering.
              </p>
            </div>
            <div className="about-columns">
              <div className="experience-column">
                <h3 className="column-heading">Experience &amp; education</h3>
                <div className="experience-list">
                  {experience.map((entry, index) => (
                    <motion.article
                      className="experience-item"
                      key={entry.organization}
                      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.5,
                        delay: reducedMotion ? 0 : index * 0.07,
                      }}
                    >
                      <span className="experience-count">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="experience-main">
                        <span className="experience-period">{entry.period}</span>
                        <h4>{entry.organization}</h4>
                        <p>{entry.role}</p>
                        <span className="experience-impact">{entry.impact}</span>
                      </div>
                      <span className="experience-location">{entry.location}</span>
                    </motion.article>
                  ))}
                </div>
              </div>
              <div className="capabilities-column">
                <h3 className="column-heading">Capabilities</h3>
                <div className="capability-list">
                  {capabilities.map((group, index) => (
                    <motion.article
                      className="capability-group"
                      key={group.title}
                      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.5,
                        delay: reducedMotion ? 0 : index * 0.08,
                      }}
                    >
                      <div className="capability-heading">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <h4>{group.title}</h4>
                      </div>
                      <div className="capability-tags">
                        {group.tools.map((tool) => (
                          <span key={tool}>{tool}</span>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </div>
                <p className="capability-note">
                  Visual direction / storyboarding / D2C scripting / sound
                </p>
              </div>
            </div>
          </div>
        </section>

        <motion.section
          className="contact-section"
          id="contact"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
        >
          <div className="content-shell contact-inner">
            <div className="contact-eyebrow">
              <span>05 / Open channel</span>
              <span>Available for creative AI &amp; design roles</span>
            </div>
            <h2 className="contact-title">
              Let&apos;s Build
              <br />
              Together.
            </h2>
            <div className="contact-bottom">
              <div className="contact-details">
                <span className="contact-label">Direct line / email</span>
                <div className="email-row">
                  <a href="mailto:arshathfarwyz015@gmail.com">
                    arshathfarwyz015@gmail.com
                  </a>
                  <button
                    className="copy-button"
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                  >
                    {copyState === "copied" ? (
                      <Check size={18} />
                    ) : (
                      <Copy size={18} />
                    )}
                  </button>
                </div>
                <a className="phone-link" href="tel:+917708890148">
                  +91 7708890148
                </a>
                <span className="copy-feedback" role="status">
                  {copyState === "copied"
                    ? "Email copied"
                    : copyState === "failed"
                      ? "Copy failed — use the email link"
                      : ""}
                </span>
              </div>
              <div className="contact-links">
                {contactLinks.map((link) => (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    key={link.label}
                  >
                    {link.label} <ArrowUpRight size={17} />
                  </a>
                ))}
                <a
                  href={manifestData.profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Resume PDF <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="site-footer">
        <div className="content-shell footer-inner">
          <span>Arshath Farwyz / Creative Engineer</span>
          <span>Built from image, code &amp; curiosity</span>
          <a href="#home">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>

      <AnimatePresence>
        {selectedDeck && (
          <ProjectDeckViewer
            key={selectedDeck.slug}
            category={selectedDeck}
            onClose={closeDeck}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeAsset && (
          <Lightbox
            key={`${activeAsset.category.slug}-${activeAsset.item.id}`}
            asset={activeAsset}
            onClose={closeLightbox}
            onMove={moveLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}
