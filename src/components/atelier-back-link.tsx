"use client";

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { useLanguage } from "./language-provider";

export function AtelierBackLink() {
  const { lang } = useLanguage();
  return (
    <Link href="/#atolye" className="btn-text">
      <FiArrowLeft aria-hidden="true" />
      {lang === "tr" ? "Ana sayfaya dön" : "Back to home"}
    </Link>
  );
}
