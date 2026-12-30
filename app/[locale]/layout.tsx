import { Manrope } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { routing } from "@/i18n/routing";
import { resolveLocale } from "@/i18n/locale";
import { getPageMetadata } from "@/lib/metadata";

const manrope = Manrope({
  variable: "--font-manrope",
  // cyrillic: the Russian pages use the same font as the others.
  subsets: ["latin", "latin-ext", "cyrillic"],
});

// One static version of every page per language, built ahead of time.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Default title and description. Each page replaces them with its own.
export async function generateMetadata({ params }: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  return getPageMetadata(locale, "home", "/");
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);

  return (
    <html lang={locale} className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {/* Gives client components (menu, carousel, catalog cards) the
            texts of the current language. */}
        <NextIntlClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
