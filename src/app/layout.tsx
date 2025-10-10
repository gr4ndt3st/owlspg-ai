import "./globals.css";
import { Inter, Montserrat } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Suspense } from "react";
import { CSPostHogProvider } from "@/components/providers/PosthogProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "0wlSPG AI - System Prompt Generator",
  description: "Create precise, effective AI system prompts with intelligent assistance",
  openGraph: {
    title: "0wlSPG AI - System Prompt Generator",
    description: "Create precise, effective AI system prompts with intelligent assistance",
    url: "https://aispg.owlmate.my.id",
    siteName: "0wlSPG AI - System Prompt Generator",
    images: [
      {
        url: "https://aispg.owlmate.my.id/og.png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://aispg.owlmate.my.id"),
  creator: "https://x.com/0wlmate",
  applicationName: "0wlSPG AI - System Prompt Generator",
  keywords: [
    // Core functionality keywords
    "system prompt generator",
    "AI system prompt creator",
    "custom system prompt builder",
    "ChatGPT system message generator",
    "LLM system prompt maker",

    // Use cases and applications
    "AI personality customization",
    "ChatGPT behavior control",
    "AI assistant configuration",
    "custom AI instructions generator",
    "AI role definition tool",

    // Technical and specific terms
    "prompt engineering tool",
    "GPT system message template",
    "AI behavior prompting",
    "LLM instruction generator",
    "AI context setting",

    // Related concepts
    "AI personality designer",
    "ChatGPT instruction maker",
    "AI assistant customization",
    "GPT behavior modifier",
    "custom AI personality",

    // Platform specific
    "ChatGPT system prompts",
    "GPT-4 system messages",
    "Claude system prompts",
    "LLaMA instruction format",
    "OpenAI system messages",

    // Generic but relevant
    "prompt engineering",
    "AI customization",
    "LLM configuration",
    "AI instruction design",
    "system prompts",
  ],
  authors: [
    {
      name: "0wlmate",
      url: "https://x.com/0wlmate",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} font-sans`}>
        <Suspense>
          <CSPostHogProvider>
            {children}
            <Toaster />
            <Analytics />
          </CSPostHogProvider>
        </Suspense>
      </body>
    </html>
  );
}
