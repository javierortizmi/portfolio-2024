import { i18n } from "@/i18n-config";

import LocaleRedirect from "./locale-redirect";

// Static replacement for the old locale middleware: the browser picks the language.
export default function RootPage() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${i18n.defaultLocale}/`} />
      </noscript>
      <LocaleRedirect />
      <p
        style={{
          fontFamily: "sans-serif",
          textAlign: "center",
          marginTop: "4rem",
        }}
      >
        <a href="/en/">English</a> · <a href="/es/">Español</a>
      </p>
    </>
  );
}
