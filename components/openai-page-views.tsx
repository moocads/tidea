"use client";

import {usePathname} from "next/navigation";
import {useEffect, useRef} from "react";

export function OpenAIPageViews({productPaths}: {productPaths: string[]}) {
  const pathname = usePathname();
  const lastPathname = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPathname.current === pathname || !window.oaiq) return;

    lastPathname.current = pathname;
    window.oaiq("measure", "page_viewed", {type: "contents"});

    if (productPaths.includes(pathname)) {
      window.oaiq("measure", "contents_viewed", {type: "contents"});
    }
  }, [pathname, productPaths]);

  return null;
}
