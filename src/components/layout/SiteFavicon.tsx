import { useEffect } from "react";
import { usePageContent } from "@/hooks/usePageContent";
import { assetUrl } from "@/lib/assetUrl";

export function SiteFavicon() {
  const { data } = usePageContent("site-settings", { favicon: "" });

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
    if (icon) icon.href = data.favicon ? assetUrl(data.favicon) : "/favicon.png";
  }, [data.favicon]);

  return null;
}
