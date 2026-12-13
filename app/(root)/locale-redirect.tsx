"use client";

import { useEffect } from "react";

import { pickLocale } from "@/lib/locale";

export default function LocaleRedirect() {
  useEffect(() => {
    window.location.replace(`/${pickLocale(navigator.languages)}/`);
  }, []);

  return null;
}
