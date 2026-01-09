
"use client";

import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import logo from "@/app/logo.png";
import { Mail, Instagram, ShieldCheck, Stethoscope, BarChart, BookOpen, MapPin } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Tentang kami & Latar Belakang
          </h1>
        </div>

        <Card>
          <CardHeader className="items-center">
            <Image
              src={logo}
              alt="Renamir Care Logo"
              width={80}
              height={80}
            />
          </CardHeader>
          <CardContent className="prose prose-lg dark:prose-invert max-w-full text-justify space-y-4">
            <p>
              Penyakit tidak menular seperti Penyakit Ginjal Kronis (PGK) terus meningkat di Indonesia, termasuk pada usia produktif. Rendahnya skrining dini, minimnya informasi kesehatan yang mudah dipahami, serta keterbatasan layanan pemeriksaan membuat banyak kasus baru tidak terdeteksi.
            </p>
            <p>
              Di SMA Negeri 1 Mirit, pemahaman mengenai kesehatan ginjal dan pola hidup sehat masih perlu ditingkatkan. Siswa, guru, dan masyarakat membutuhkan sarana skrining mandiri yang sederhana, cepat, dan dapat diakses tanpa fasilitas medis khusus.
            </p>
            <p>
              Untuk itu, dikembangkan sebuah aplikasi digital ringan dan edukatif yang dapat diakses melalui semua perangkat. Aplikasi ini berfungsi untuk:
            </p>
            <ul className="list-disc pl-5 space-y-2">
                <li>Melakukan skrining awal mandiri tanpa biodata sensitif.</li>
                <li>Menyediakan skrining lanjutan dengan parameter kesehatan yang lebih akurat.</li>
                <li>Menampilkan dashboard informasi resmi terkait diabetes dan penyakit ginjal.</li>
                <li>Memberikan edukasi kesehatan yang praktis dan mudah dipahami.</li>
            </ul>
            <p>
              Inovasi ini mendukung literasi kesehatan di SMA Negeri 1 Mirit. Dengan memanfaatkan teknologi, aplikasi ini diharapkan membantu masyarakat melakukan deteksi dini risiko penyakit ginjal dan diabetes secara mandiri dan cepat.
            </p>
            
            <div className="border-t pt-4 mt-6 flex flex-col items-center justify-center gap-4 not-prose">
              <a href="https://www.instagram.com/sman1mirit_kebumen/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-primary hover:underline">
                <Instagram className="h-5 w-5 text-muted-foreground" />
                <span>@sman1mirit_kebumen</span>
              </a>
              <a href="mailto:smanegeri1mirit@gmail.com" className="flex items-center gap-2 font-semibold text-primary hover:underline">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <span>smanegeri1mirit@gmail.com</span>
              </a>
              <div className="flex items-start text-center gap-2 font-semibold text-primary">
                <MapPin className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                <span className="text-sm">Jl. Daendels, Depok, Tlogodepok, Kec. Mirit, Kabupaten Kebumen, Jawa Tengah 54395</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
