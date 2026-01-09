
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, ThumbsUp, ThumbsDown, CheckCircle, XCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  waterIntake: z.enum(["kurang", "cukup", "banyak"]),
  saltIntake: z.enum(["tinggi", "sedang", "rendah"]),
  physicalActivity: z.enum(["jarang", "kadang", "rutin"]),
  sleepQuality: z.enum(["buruk", "cukup", "baik"]),
  usesNsaids: z.enum(["sering", "kadang", "tidak"]),
  smoking: z.enum(["ya", "tidak"]),
  sugaryDrinks: z.enum(["sering", "kadang", "tidak"]),
});

type FormData = z.infer<typeof formSchema>;

interface HabitAnalysis {
    habit: string;
    isGood: boolean;
    feedback: string;
}

const habitDefinitions = {
    waterIntake: {
        kurang: { isGood: false, feedback: "Minum kurang dari 8 gelas sehari dapat membebani ginjal dan meningkatkan risiko batu ginjal." },
        cukup: { isGood: true, feedback: "Minum 8-10 gelas sehari membantu ginjal berfungsi optimal." },
        banyak: { isGood: true, feedback: "Minum lebih dari 10 gelas baik, asalkan tidak ada kondisi medis yang membatasi cairan." },
    },
    saltIntake: {
        tinggi: { isGood: false, feedback: "Konsumsi garam tinggi dapat menaikkan tekanan darah dan mempercepat kerusakan ginjal." },
        sedang: { isGood: false, feedback: "Meskipun sedang, mengurangi asupan garam akan lebih baik untuk kesehatan ginjal jangka panjang." },
        rendah: { isGood: true, feedback: "Membatasi garam adalah langkah kunci untuk melindungi ginjal Anda." },
    },
    physicalActivity: {
        jarang: { isGood: false, feedback: "Kurang aktivitas fisik terkait dengan peningkatan risiko diabetes dan hipertensi, yang membahayakan ginjal." },
        kadang: { isGood: true, feedback: "Berolahraga 1-2 kali seminggu sudah merupakan awal yang baik. Tingkatkan jika memungkinkan." },
        rutin: { isGood: true, feedback: "Aktivitas fisik rutin (3-5 kali seminggu) sangat baik untuk mengontrol tekanan darah dan gula darah." },
    },
    sleepQuality: {
        buruk: { isGood: false, feedback: "Tidur yang buruk dan kurang dapat mengganggu ritme alami ginjal dan meningkatkan tekanan darah." },
        cukup: { isGood: true, feedback: "Tidur yang cukup membantu meregulasi fungsi ginjal dan kesehatan secara keseluruhan." },
        baik: { isGood: true, feedback: "Kualitas tidur yang baik adalah fondasi penting untuk kesehatan ginjal." },
    },
    usesNsaids: {
        sering: { isGood: false, feedback: "Penggunaan obat anti-nyeri (NSAID) secara rutin dapat menyebabkan kerusakan ginjal serius." },
        kadang: { isGood: false, feedback: "Meskipun hanya sesekali, penggunaan NSAID tanpa anjuran dokter tetap berisiko." },
        tidak: { isGood: true, feedback: "Tidak menggunakan NSAID tanpa anjuran medis adalah pilihan yang sangat bijak untuk ginjal Anda." },
    },
    smoking: {
        ya: { isGood: false, feedback: "Merokok merusak pembuluh darah di seluruh tubuh, termasuk di ginjal, dan mempercepat penurunan fungsi ginjal." },
        tidak: { isGood: true, feedback: "Tidak merokok adalah salah satu hal terbaik yang bisa Anda lakukan untuk kesehatan ginjal dan jantung." },
    },
    sugaryDrinks: {
        sering: { isGood: false, feedback: "Minuman manis meningkatkan risiko obesitas dan diabetes tipe 2, penyebab utama penyakit ginjal." },
        kadang: { isGood: false, feedback: "Mengurangi konsumsi minuman manis, bahkan yang hanya sesekali, akan sangat bermanfaat." },
        tidak: { isGood: true, feedback: "Menghindari minuman manis adalah langkah cerdas untuk menjaga berat badan dan melindungi ginjal." },
    }
};

const questions = [
    { name: "waterIntake", label: "Bagaimana konsumsi air putih harian Anda?", options: [{value: "kurang", label: "Kurang dari 8 gelas"}, {value: "cukup", label: "Cukup (8-10 gelas)"}, {value: "banyak", label: "Banyak (>10 gelas)"}] },
    { name: "saltIntake", label: "Seberapa sering Anda mengonsumsi makanan olahan atau asin?", options: [{value: "tinggi", label: "Hampir setiap hari"}, {value: "sedang", label: "Beberapa kali seminggu"}, {value: "rendah", label: "Jarang atau tidak pernah"}] },
    { name: "physicalActivity", label: "Seberapa sering Anda berolahraga (min. 30 menit)?", options: [{value: "jarang", label: "Jarang atau tidak sama sekali"}, {value: "kadang", label: "1-2 kali seminggu"}, {value: "rutin", label: "3-5 kali seminggu atau lebih"}] },
    { name: "sleepQuality", label: "Bagaimana kualitas tidur Anda pada umumnya?", options: [{value: "buruk", label: "Buruk (kurang dari 6 jam/sering terbangun)"}, {value: "cukup", label: "Cukup (6-7 jam)"}, {value: "baik", label: "Baik (7-8 jam tanpa gangguan)"}] },
    { name: "usesNsaids", label: "Seberapa sering Anda minum obat pereda nyeri (seperti ibuprofen)?", options: [{value: "sering", label: "Hampir setiap minggu"}, {value: "kadang", label: "Beberapa kali sebulan"}, {value: "tidak", label: "Hampir tidak pernah"}]},
    { name: "smoking", label: "Apakah Anda merokok?", options: [{value: "ya", label: "Ya"}, {value: "tidak", label: "Tidak"}]},
    { name: "sugaryDrinks", label: "Seberapa sering Anda minum minuman manis (soda, teh kemasan, dll)?", options: [{value: "sering", label: "Setiap hari"}, {value: "kadang", label: "1-3 kali seminggu"}, {value: "tidak", label: "Jarang atau tidak pernah"}]},
] as const;

export default function HabitTrackerPage() {
  const [results, setResults] = useState<HabitAnalysis[] | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(data: FormData) {
    const analysis: HabitAnalysis[] = [];
    
    (Object.keys(data) as Array<keyof FormData>).forEach(key => {
        const value = data[key];
        const questionLabel = questions.find(q => q.name === key)?.label || key;
        const habitInfo = habitDefinitions[key as keyof typeof habitDefinitions][value as keyof typeof habitDefinitions[keyof typeof habitDefinitions]];

        if (habitInfo) {
            analysis.push({
                habit: questionLabel,
                isGood: habitInfo.isGood,
                feedback: habitInfo.feedback,
            });
        }
    });
    
    setResults(analysis);
  }
  
  const goodHabits = results?.filter(r => r.isGood) || [];
  const badHabits = results?.filter(r => !r.isGood) || [];

  return (
    <div className="animate-fade-in-up">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Habit Tracker Kesehatan Ginjal
        </h1>
        <p className="mt-2 text-muted-foreground">
          Cek kebiasaan harian Anda dan lihat dampaknya bagi kesehatan ginjal.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-2xl">
        {!results ? (
          <Card>
            <CardHeader>
              <CardTitle>Kuesioner Gaya Hidup</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {questions.map((q) => (
                      <FormField
                        key={q.name}
                        control={form.control}
                        name={q.name}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{q.label}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Pilih salah satu" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {q.options.map(opt => (
                                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                  ))}

                  <Button type="submit" className="w-full !mt-8">
                    Lihat Hasil Analisis
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Analisis Kebiasaan Anda</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-semibold text-green-600 mb-4">
                  <ThumbsUp />
                  Kebiasaan Baik
                </h3>
                <div className="space-y-3">
                  {goodHabits.length > 0 ? goodHabits.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Anda sudah baik dalam hal ini!</p>
                        <p className="text-sm text-muted-foreground">{item.feedback}</p>
                      </div>
                    </div>
                  )) : <p className="text-muted-foreground italic">Belum ada kebiasaan baik yang terdeteksi. Ayo mulai perbaiki!</p>}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xl font-semibold text-red-600 mb-4">
                  <ThumbsDown />
                  Perlu Ditingkatkan
                </h3>
                <div className="space-y-3">
                  {badHabits.length > 0 ? badHabits.map((item, index) => (
                     <div key={index} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <XCircle className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                         <p className="font-medium">Perhatikan kebiasaan ini!</p>
                        <p className="text-sm text-muted-foreground">{item.feedback}</p>
                      </div>
                    </div>
                  )) : <p className="text-muted-foreground italic">Luar biasa! Tidak ada kebiasaan buruk yang terdeteksi.</p>}
                </div>
              </div>
              
              <Alert variant="destructive" className="mt-6">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Penting</AlertTitle>
                <AlertDescription>
                  Analisis ini adalah panduan umum dan bukan pengganti nasihat medis. Untuk evaluasi lengkap, konsultasikan dengan dokter.
                </AlertDescription>
              </Alert>

              <Button variant="outline" onClick={() => setResults(null)} className="w-full">
                Ulangi Kuesioner
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
