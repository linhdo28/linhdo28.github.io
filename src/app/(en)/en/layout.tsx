import type { Metadata } from "next";
import { Document } from "@/components/document";
import { content } from "@/content";

export const metadata: Metadata = content.en.meta;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
