
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert, BookOpen, ExternalLink, Calculator } from "lucide-react";
import Link from "next/link";

export default function DisclaimerPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Informasi Penting & Metodologi
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Informasi penting mengenai penggunaan, batasan, dan metodologi alat skrining ini.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Alert variant="destructive">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle>Bukan Pengganti Nasihat Medis</AlertTitle>
          <AlertDescription>
            Hasil dari semua fitur skrining dan kalkulator yang disediakan di aplikasi ini
            adalah **prediksi dan estimasi** berdasarkan data yang Anda masukkan.
            Alat ini **TIDAK memberikan diagnosis medis**. Hasil skrining bisa saja salah atau tidak sepenuhnya akurat untuk kondisi individu Anda.
            <br /><br />
            Kami sangat menyarankan Anda untuk **berkonsultasi dengan tenaga kesehatan profesional** (dokter di puskesmas, klinik, atau rumah sakit) untuk evaluasi lebih lanjut, diagnosis yang akurat, dan rekomendasi perawatan yang tepat. Jangan menunda atau mengabaikan nasihat medis profesional berdasarkan informasi dari aplikasi ini.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen />
              Metodologi dan Standar yang Digunakan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Untuk menjaga transparansi, berikut adalah standar dan formula yang kami gunakan dalam analisis skrining dan kalkulator:
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong>Kalkulator Kebutuhan Air Minum:</strong> Perhitungan didasarkan pada formula umum: asupan dasar **30-35 ml per kg berat badan**, ditambah penyesuaian berdasarkan tingkat aktivitas. Tingkat aktivitas sedang menambah 500 ml, dan aktivitas tinggi menambah 1000 ml. Ini adalah rekomendasi umum dan tidak menggantikan saran medis.
              </li>
              <li>
                <strong>Estimasi Laju Filtrasi Glomerulus (eGFR):</strong> Perhitungan pada Skrining Lanjutan menggunakan rumus **CKD-EPI 2021 Equation**, yang merupakan standar terkini untuk memperkirakan fungsi ginjal.
              </li>
              <li>
                <strong>Stadium Ginjal dan Albuminuria:</strong> Klasifikasi tingkat risiko dan kategori albuminuria (A1, A2, A3) mengacu pada pedoman internasional dari **KDIGO (Kidney Disease: Improving Global Outcomes)**.
              </li>
              <li>
                <strong>Risiko Diabetes:</strong> Penentuan risiko (Normal, Pre-diabetes, Diabetes) didasarkan pada standar yang ditetapkan oleh **ADA (American Diabetes Association)** dan diadopsi oleh **PERKENI (Perkumpulan Endokrinologi Indonesia)**.
              </li>
              <li>
                <strong>Risiko Hipertensi:</strong> Klasifikasi tingkat tekanan darah (Normal, Pra-hipertensi, Derajat 1, Derajat 2) menggunakan acuan dari pedoman **AHA/JNC-8 (American Heart Association/Joint National Committee)**.
              </li>
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Sumber Referensi Tambahan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
             <p>Untuk memperkuat pemahaman Anda, kami mendorong Anda untuk mengunjungi sumber-sumber tepercaya berikut:</p>
             <div className="flex flex-col space-y-2">
                <a href="https://kdigo.org/guidelines/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline flex items-center gap-2">
                    KDIGO Guidelines <ExternalLink className="h-4 w-4" />
                </a>
                <a href="https://diabetes.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline flex items-center gap-2">
                    American Diabetes Association (ADA) <ExternalLink className="h-4 w-4" />
                </a>
                 <a href="https://www.heart.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline flex items-center gap-2">
                    American Heart Association (AHA) <ExternalLink className="h-4 w-4" />
                </a>
                 <a href="https://www.kidney.org/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline flex items-center gap-2">
                    National Kidney Foundation <ExternalLink className="h-4 w-4" />
                </a>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
