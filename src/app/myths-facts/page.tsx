"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, CheckCircle } from "lucide-react";

const mythsAndFacts = [
    { myth: "Minum sedikit air tidak masalah.", fact: "Kurang cairan bisa memicu batu ginjal dan membebani fungsi ginjal." },
    { myth: "Penyakit ginjal hanya menyerang orang tua.", fact: "Remaja dan dewasa muda juga dapat terkena terutama bila gaya hidup buruk." },
    { myth: "Penyakit ginjal pasti bergejala sejak awal.", fact: "Sebagian besar tidak bergejala sampai stadium lanjut." },
    { myth: "Air putih berlebih bisa menyembuhkan ginjal rusak.", fact: "Cukup air itu baik, tetapi kerusakan ginjal tidak bisa diperbaiki hanya dengan minum lebih banyak." },
    { myth: "Makanan asin hanya menaikkan tekanan darah.", fact: "Garam berlebih mempercepat kerusakan ginjal." },
    { myth: "Sakit pinggang menandakan sakit ginjal.", fact: "Ginjal jarang menimbulkan nyeri; nyeri pinggang lebih sering karena otot/tulang." },
    { myth: "Urine jernih artinya ginjal sehat.", fact: "Warna urine hanya menunjukkan hidrasi, bukan kondisi ginjal." },
    { myth: "Obat herbal selalu aman.", fact: "Banyak herbal dapat merusak ginjal bila dikonsumsi berlebihan atau tercemar." },
    { myth: "Penyakit ginjal hanya menyerang orang dengan riwayat keluarga.", fact: "Mayoritas tanpa riwayat keluarga; pola hidup dan penyakit metabolik lebih berpengaruh." },
    { myth: "Orang dengan penyakit ginjal tidak boleh minum banyak air.", fact: "Pembatasan air tergantung kondisi dan harus diarahkan oleh dokter." },
    { myth: "Cuci darah berarti hidup pasti tidak lama.", fact: "Banyak pasien dialysis bisa hidup produktif bertahun-tahun bila teratur." },
    { myth: "Hanya gula yang memicu kerusakan ginjal.", fact: "Tekanan darah tinggi justru penyebab utama kerusakan ginjal setelah diabetes." },
    { myth: "Suplemen vitamin selalu aman.", fact: "Beberapa vitamin dan suplemen dosis tinggi dapat membebani ginjal." },
    { myth: "Minum kopi merusak ginjal.", fact: "Konsumsi kopi wajar umumnya aman; yang berbahaya adalah gula dan krimer berlebih." },
    { myth: "Minuman energi aman jika tidak diminum tiap hari.", fact: "Kandungan kafein tinggi, gula, dan aditif dapat membahayakan ginjal jika sering dikonsumsi." },
    { myth: "Olahraga berat bisa merusak ginjal.", fact: "Olahraga justru melindungi ginjal; yang berbahaya adalah dehidrasi parah saat olahraga ekstrem." },
    { myth: "Antibiotik pasti aman selama beli di apotek.", fact: "Banyak antibiotik bisa merusak ginjal bila digunakan tanpa aturan dan tanpa resep." },
    { myth: "Semua obat pereda nyeri aman dikonsumsi harian.", fact: "NSAID seperti ibuprofen dapat merusak ginjal jika diminum sering atau tanpa pengawasan." },
    { myth: "Hanya orang gemuk yang bisa kena penyakit ginjal.", fact: "Orang dengan berat normal juga bisa terkena, apalagi jika punya hipertensi atau konsumsi garam tinggi." },
    { myth: "Jika tidak ada keluhan, berarti ginjal pasti sehat.", fact: "Banyak kerusakan ginjal berkembang diam-diam; pemeriksaan tekanan darah dan urine sederhana sangat penting." },
];

export default function MythsFactsPage() {
  return (
    <div className="animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Mitos dan Fakta Seputar Ginjal
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Pisahkan antara mitos yang salah kaprah dengan fakta medis yang benar tentang kesehatan ginjal.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 md:p-6">
          <Accordion type="single" collapsible className="w-full">
            {mythsAndFacts.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left hover:no-underline">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                    <span><strong className="text-destructive">Mitos:</strong> {item.myth}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex items-start gap-3 text-base pl-8 py-2">
                     <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                     <p><strong className="text-green-600">Fakta:</strong> {item.fact}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
