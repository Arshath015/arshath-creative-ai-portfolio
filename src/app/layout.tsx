import type { Metadata } from "next";
import {
  Anton,
  JetBrains_Mono,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import Preloader from "@/components/preloader";
import "./globals.css";

const anton = Anton({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: "400",
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Arshath Farwyz — AI Creative Engineer",
  description:
    "Creative engineering, generative filmmaking, brand systems, and image-to-CAD work by Arshath Farwyz.",
  metadataBase: new URL("https://arshathfarwyz.lovable.app"),
  openGraph: {
    title: "Arshath Farwyz — AI Creative Engineer",
    description:
      "Production creative-AI systems, generative films, and visual engineering.",
    type: "website",
    images: [
      {
        url: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/profile/my-pic.png",
        width: 1200,
        height: 630,
        alt: "Arshath Farwyz, AI Creative Engineer",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${syne.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} h-full antialiased portfolio-preloader-lock`}
    >
      <body className="min-h-full flex flex-col portfolio-preloader-lock">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
