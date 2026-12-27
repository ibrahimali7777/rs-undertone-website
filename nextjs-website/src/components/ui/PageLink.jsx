"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Link to another page. Next.js gets a page ready when its link is on screen. This also does it for links that are
 * further down or inside the closed phone menu, once the current page has loaded, so every page opens at once.
 */
export default function PageLink({ href, ...props }) {
  const router = useRouter();
  const page = href.split("#")[0];

  useEffect(() => {
    if (!page || navigator.connection?.saveData) return;
    let timer;
    const start = () => (timer = setTimeout(() => router.prefetch(page), 600));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [router, page]);

  return <Link href={href} {...props} />;
}
