import type { Metadata } from "next";
import Link from "next/link";
import { Document } from "@/components/document";
import { buttonVariants } from "@/components/ui/button";
import { content } from "@/content";

export const metadata: Metadata = { title: content.vi.notFound.title };

export default function GlobalNotFound() {
  const { title, back } = content.vi.notFound;

  return (
    <Document lang="vi">
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="font-mono text-primary">404</p>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <Link href="/" className={buttonVariants()}>
          {back}
        </Link>
      </main>
    </Document>
  );
}
