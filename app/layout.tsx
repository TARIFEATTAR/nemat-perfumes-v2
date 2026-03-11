import { cormorant, montserrat } from "./fonts";
import "./globals.css";
import { PhosphorIconContext } from "./providers";
import { Geist } from "next/font/google";
import { cn } from "../lib/utils";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { GraceWidget } from "@/components/grace/GraceWidget";
import { GraceProvider } from "@/components/grace/GraceProvider";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";

export const metadata = {
  title: "Nemat Perfumes | Artisan Fragrances Since 1860",
  description: "Six generations of the Attarwala family have handcrafted authentic Indian attars. Discover the fragrance that was made for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(cormorant.variable, montserrat.variable, "font-sans", geist.variable)}>
      <body className="flex min-h-screen flex-col">
        <PhosphorIconContext>
          <GraceProvider>
            <CartProvider>
              <CartDrawer />
              <AnnouncementBar />
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
              <GraceWidget />
              <LocalBusinessSchema />
            </CartProvider>
          </GraceProvider>
        </PhosphorIconContext>
      </body>
    </html>
  );
}
