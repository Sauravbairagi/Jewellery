// src/components/layout/FooterSocialLinks.tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cmsApi } from "@/lib/api/services";
import type { ApiCmsItem } from "@/lib/api/types";

interface SocialLinkItem {
  id: string;
  title: string;
  icon: string;
  linkUrl: string;
}

/* Hardcoded fallback disabled — loaded strictly from backend CMS (GET /cms/social-links)
const DEFAULT_SOCIALS: SocialLinkItem[] = [
  { id: "ig", title: "Instagram", icon: "instagram", linkUrl: "https://instagram.com" },
  { id: "fb", title: "Facebook", icon: "facebook", linkUrl: "https://facebook.com" },
  { id: "yt", title: "YouTube", icon: "youtube", linkUrl: "https://youtube.com" },
  { id: "pi", title: "Pinterest", icon: "pinterest", linkUrl: "https://pinterest.com" },
  { id: "wa", title: "WhatsApp", icon: "whatsapp", linkUrl: "https://wa.me/919876543210" },
];
*/

function renderSocialIcon(iconKey: string): ReactNode {
  const key = iconKey.toLowerCase().trim();
  if (key.includes("insta")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes("face") || key === "fb") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
      </svg>
    );
  }
  if (key.includes("you") || key === "yt") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
        <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes("pin")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M11 19l1.5-6.5m0 0a3 3 0 1 1 4.2-.8c-.5 1.8-1.8 2.8-3 2.5a1.6 1.6 0 0 1-1.2-1.7" />
      </svg>
    );
  }
  if (key.includes("whats") || key === "wa") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M9.5 9.5c.3 1.4 1.6 3.2 3.4 4.2l1.2-1c.2-.2.5-.2.8 0l1.4.8" />
      </svg>
    );
  }
  if (key.includes("twit") || key === "x") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4l16 16M20 4 4 20" />
      </svg>
    );
  }
  if (key.includes("linked")) {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

export default function FooterSocialLinks() {
  const [links, setLinks] = useState<SocialLinkItem[]>([]);

  useEffect(() => {
    let active = true;
    cmsApi
      .getSocialLinks()
      .then((res) => {
        if (!active) return;
        const list: ApiCmsItem[] = Array.isArray(res)
          ? res
          : res.items ?? res.socialLinks ?? [];
        const activeLinks = list
          .filter((item) => item.isActive !== false && item.linkUrl)
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
          .map((item) => ({
            id: item._id,
            title: item.title,
            icon: item.icon || item.title,
            linkUrl: item.linkUrl!,
          }));
        setLinks(activeLinks);
      })
      .catch(() => {
        if (active) setLinks([]);
      });
    return () => {
      active = false;
    };
  }, []);

  if (links.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5" aria-label="Social media">
      {links.map((s) => (
        <a
          key={s.id}
          href={s.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.title}
          title={s.title}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F5]/20 text-[#FAF8F5]/75 transition-colors hover:border-[#B89758] hover:bg-[#B89758]/15 hover:text-[#B89758]"
        >
          {renderSocialIcon(s.icon)}
        </a>
      ))}
    </div>
  );
}
