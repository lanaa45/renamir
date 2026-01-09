
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  ClipboardList,
  ClipboardPlus,
  BarChart3,
  CheckSquare,
  HelpCircle,
  ShieldAlert,
  GlassWater,
  Camera,
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { educationContent } from "@/lib/articles";
import { Badge } from "@/components/ui/badge";

const featureLinks = [
  { href: "/early-screening", label: "Skrining Awal", icon: ClipboardList },
  { href: "/advanced-screening", label: "Skrining Lanjutan", icon: ClipboardPlus },
  { href: "/food-lens", label: "Analisis Makanan", icon: Camera },
  { href: "/dashboard", label: "Statistik", icon: BarChart3 },
  { href: "/informasi-penting", label: "Kalkulator Air", icon: GlassWater },
  { href: "/habit-tracker", label: "Habit Tracker", icon: CheckSquare },
  { href: "/myths-facts", label: "Mitos & Fakta", icon: HelpCircle },
  { href: "/disclaimer", label: "Informasi Penting", icon: ShieldAlert },
];

export default function Home() {
    const groupedArticles = educationContent.reduce((acc, article) => {
    if (!acc[article.category]) {
      acc[article.category] = [];
    }
    acc[article.category].push(article);
    return acc;
  }, {} as Record<string, typeof educationContent>);

  const categoryOrder = ['Gaya Hidup', 'Mekanisme & Anotomi Ginjal', 'Penyakit-Penyakit'];

  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {/* Hero Section */}
      <section className="relative animate-fade-in-up text-center">
        <div className="relative z-10 flex flex-col gap-4 items-center">
          
          <div className="mt-6 w-full max-w-4xl">
            <h2 className="text-lg font-headline tracking-tight text-foreground">Cek Kesehatan Ginjal & Edukasi</h2>
            <h2 className="text-xl font-bold font-headline tracking-tight mb-4">Fitur Utama</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {featureLinks.map((item) => (
                <Link
                  href={item.href}
                  key={item.href}
                  className="group flex items-center text-left gap-3 p-3 rounded-lg bg-card/50 backdrop-blur-sm text-card-foreground border shadow-sm transition-all hover:bg-primary/5 hover:shadow-md hover:-translate-y-1"
                >
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <item.icon className="h-5 w-5 text-card-foreground" />
                  </div>
                  <span className="text-sm font-semibold">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
        <div className="text-center mb-8">
            <h2 className="text-2xl font-bold font-headline tracking-tight">Edukasi</h2>
            <p className="mt-2 text-sm text-muted-foreground">Pelajari lebih lanjut tentang kesehatan ginjal, gaya hidup, dan manajemen penyakit.</p>
        </div>
        <div className="flex flex-col gap-16">
          {categoryOrder.map((category) => {
            const articles = groupedArticles[category];
            if (!articles) return null;
            return (
              <Card key={category} className="overflow-hidden bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <h2 className="text-2xl font-bold font-headline tracking-tight">
                        {category}
                    </h2>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {articles.map((item) => {
                        const image = PlaceHolderImages.find(
                            (p) => p.id === item.image_id
                        )!;
                        return (
                            <Card
                            key={item.slug}
                            className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
                            >
                            <Link href={item.link} className="block">
                                <div className="relative h-48 w-full">
                                <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    data-ai-hint={image.imageHint}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover"
                                />
                                </div>
                            </Link>
                            <CardHeader>
                                <Badge variant="secondary" className="w-fit">
                                {item.category}
                                </Badge>
                                <CardTitle className="mt-2">
                                <Link href={item.link}>{item.title}</Link>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="line-clamp-3">
                                {item.description}
                                </CardDescription>
                            </CardContent>
                            <CardFooter>
                                <Link
                                href={item.link}
                                className="flex items-center font-semibold text-blue-600"
                                >
                                Baca Selengkapnya
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </CardFooter>
                            </Card>
                        );
                        })}
                    </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  );
}
