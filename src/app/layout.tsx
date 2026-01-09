
import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { PageLoader } from "@/components/layout/page-loader";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Renamir Care",
  description: "Deteksi dan manajemen dini kesehatan ginjal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          inter.variable,
          lora.variable
        )}
      >
        <PageLoader />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          <ScrollToTop />
          <div id="stars"></div>
          <div id="stars2"></div>
          <div id="stars3"></div>
          <div className="relative flex min-h-dvh flex-col">
            <Header />
            <main className="container flex-1 py-8 md:py-12">{children}</main>
            <footer className="mt-auto border-t py-6 md:py-8">
              <div className="container text-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} SMA Negeri 1 Mirit. All rights reserved.</p>
              </div>
            </footer>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
