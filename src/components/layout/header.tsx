
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Home,
  ClipboardList,
  ClipboardPlus,
  BarChart3,
  CheckSquare,
  HelpCircle,
  Info,
  ShieldAlert,
  GlassWater,
  Camera,
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/app/logo.png";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/early-screening", label: "Skrining Awal", icon: ClipboardList },
  { href: "/advanced-screening", label: "Skrining Lanjutan", icon: ClipboardPlus },
  { href: "/food-lens", label: "Analisis Makanan", icon: Camera },
  { href: "/dashboard", label: "Statistik", icon: BarChart3 },
  { href: "/informasi-penting", label: "Kalkulator Air", icon: GlassWater },
  { href: "/habit-tracker", label: "Habit Tracker", icon: CheckSquare },
  { href: "/myths-facts", label: "Mitos & Fakta", icon: HelpCircle },
  { href: "/disclaimer", label: "Informasi Penting", icon: ShieldAlert },
];

function NavigationLinks({ onLinkClick }: { onLinkClick: () => void }) {
  const pathname = usePathname();
  const baseClasses =
    "flex items-center gap-3 rounded-lg transition-all text-lg px-4 py-3";
  const activeClasses = "bg-primary text-primary-foreground font-semibold";
  const inactiveClasses = "text-foreground hover:bg-muted";

  return (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onLinkClick}
          className={cn(
            baseClasses,
            pathname === item.href ? activeClasses : inactiveClasses
          )}
        >
          <item.icon className="h-5 w-5" />
          <span>{item.label}</span>
        </Link>
      ))}
    </>
  );
}

function MobileMenu({
  isOpen,
  onOpenChange,
  onLinkClick,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onLinkClick: () => void;
}) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button variant="default" size="sm" className="transition px-2 md:hidden">
          <Menu className="h-5 w-5" />
          <span className="ml-1 text-sm">Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="top" className="bg-background/80 backdrop-blur-sm text-foreground">
        <SheetHeader>
          <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
          <SheetDescription className="sr-only">
            Pilih tautan untuk menavigasi ke halaman lain.
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-2 p-4">
          <NavigationLinks onLinkClick={onLinkClick} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}



function DesktopMenu({
  isOpen,
  onOpenChange,
  onLinkClick,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onLinkClick: () => void;
}) {
  return (
    <div className="hidden md:block">
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetTrigger asChild>
          <Button variant="default" size="sm" className="transition px-2">
            <Menu className="h-5 w-5" />
            <span className="ml-1 text-sm">Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="top" className="bg-background/80 backdrop-blur-sm text-foreground">
          <SheetHeader>
            <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
            <SheetDescription className="sr-only">
              Pilih tautan untuk menavigasi ke halaman lain.
            </SheetDescription>
          </SheetHeader>
          <nav className="grid grid-cols-2 gap-2 p-4">
            <NavigationLinks onLinkClick={onLinkClick} />
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}


export function Header() {
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY && currentY > 60) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };
  
  const handleDesktopLinkClick = () => {
    setDesktopMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-header/80 backdrop-blur-sm text-header-foreground shadow-md transition-transform duration-300",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="container flex h-14 md:h-16 max-w-screen-2xl items-center px-4 md:px-8">
        <div className="flex flex-1 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={logo}
              alt="Renamir Care Logo"
              width={28}
              height={28}
              priority
              className="md:w-8 md:h-8"
            />
            <span className="font-headline text-base md:text-lg font-bold">
              Renamir Care
            </span>
          </Link>

          

          <div className="flex items-center gap-1 md:gap-2">
            <Link href="/about">
              <Button variant="ghost" size="icon" className="text-header-foreground hover:bg-black/10 hover:text-header-foreground">
                  <Info className="h-5 w-5" />
                  <span className="sr-only">Tentang Kami</span>
              </Button>
            </Link>
            <ThemeToggle />
            <MobileMenu
              isOpen={mobileMenuOpen}
              onOpenChange={setMobileMenuOpen}
              onLinkClick={handleMobileLinkClick}
            />
            <DesktopMenu
              isOpen={desktopMenuOpen}
              onOpenChange={setDesktopMenuOpen}
              onLinkClick={handleDesktopLinkClick}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
