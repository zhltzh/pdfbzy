import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Lightweight helpers that prefix the current locale into internal hrefs.
// English (default) keeps clean URLs ("/merge-pdf/"); Chinese gets "/zh/...".
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
