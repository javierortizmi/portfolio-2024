"use client";

import { useDictionary } from "@/context/dictionary-context";

export default function Footer() {
  const { dictionary } = useDictionary();

  return (
    <footer className="mb-10 px-4 text-center text-gray-500">
      <small className="mb-2 block text-xs">Javier Ortiz Millan. </small>
      <p className="text-xs mb-2">
        <span className="font-semibold">
          {dictionary.footerData.aboutWebsite1}
        </span>
        {dictionary.footerData.aboutWebsite2} React & Next.js (App Router,
        static export), TypeScript, Tailwind CSS, Framer Motion, Vercel hosting.
      </p>
      <a
        href="https://github.com/javierortizmi/portfolio-2024"
        className="hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p className="text-xs font-semibold">
          {dictionary.footerData.code}{" "}
          <span className="font-normal">(GitHub)</span>
        </p>
      </a>
    </footer>
  );
}
