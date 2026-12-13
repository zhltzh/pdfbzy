import type { Metadata } from "next";
import { getToolMetadata } from "@/config/seo";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return getToolMetadata("create-blank-pdf", params.locale);
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
