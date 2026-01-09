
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, ArrowRight, Bed, Info, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  age: z.coerce.number().min(1, "Usia tidak valid").max(120, "Usia tidak valid"),
  gender: z.enum(["pria", "wanita"], { required_error: "Jenis kelamin harus diisi." }),
  weight: z.coerce.number().min(10, "Berat badan tidak valid"),
  height: z.coerce.number().min(50, "Tinggi badan tidak valid"),
  hasDiabetes: z.enum(["ya", "tidak"], { required_error: "Pilihan ini harus diisi." }),
  usesNsaids: z.enum(["ya", "tidak"], { required_error: "Pilihan ini harus diisi." }),
  hasHypertension: z.enum(["ya", "tidak"], { required_error: "Pilihan ini harus diisi." }),
  urinationFrequency: z.enum(["1-2", "3-4", "normal", "sering"], { required_error: "Frekuensi harus diisi." }),
  hasSwelling: z.enum(["ya", "tidak"], { required_error: "Pilihan ini harus diisi." }),
  hasWeaknessOrNausea: z.enum(["ya", "tidak"], { required_error: "Pilihan ini harus diisi." }),
  waterIntake: z.enum(["kurang", "cukup", "banyak"]).optional(),
  saltIntake: z.enum(["tinggi", "sedang", "rendah"]).optional(),
  physicalActivity: z.enum(["jarang", "kadang", "rutin", "sering"]).optional(),
  sleepQuality: z.enum(["buruk", "cukup", "baik"]).optional(),
});

type FormData = z.infer<typeof formSchema>;
type RiskLevel = "Rendah" | "Sedang" | "Tinggi";

const riskSuggestions: Record<RiskLevel, { title: string; suggestion: string }> = {
  Rendah: {
    title: "Risiko Rendah Terdeteksi",
    suggestion: "Risiko Anda nampaknya rendah. Pertahankan gaya hidup sehat, termasuk pola makan seimbang dan olahraga teratur. Lanjutkan pemeriksaan rutin dengan dokter Anda.",
  },
  Sedang: {
    title: "Risiko Sedang Terdeteksi",
    suggestion: "Anda memiliki beberapa faktor risiko. Penting untuk mengelolanya. Kami menyarankan untuk mendiskusikan hasil ini dengan penyedia layanan kesehatan dan mempertimbangkan pemantauan tekanan darah dan gula darah secara lebih teratur.",
  },
  Tinggi: {
    title: "Risiko Tinggi Terdeteksi",
    suggestion: "Anda memiliki beberapa faktor risiko signifikan. Kami sangat menyarankan untuk segera menjadwalkan janji temu dengan penyedia layanan kesehatan. Mereka mungkin menyarankan tes lebih lanjut, seperti Skrining Lanjutan kami.",
  },
};

const InfoPopover = ({ text }: { text: string }) => (
  <Popover>
    <PopoverTrigger asChild>
      <Info className="h-4 w-4 text-muted-foreground cursor-pointer ml-2" />
    </PopoverTrigger>
    <PopoverContent className="w-64 sm:w-72 md:w-80">
      <p className="text-sm">{text}</p>
    </PopoverContent>
  </Popover>
);

export default function EarlyScreeningPage() {
  const [riskLevel, setRiskLevel] = useState<RiskLevel | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
      gender: undefined,
      weight: undefined,
      height: undefined,
      hasDiabetes: undefined,
      usesNsaids: undefined,
      hasHypertension: undefined,
      urinationFrequency: undefined,
      hasSwelling: undefined,
      hasWeaknessOrNausea: undefined,
      waterIntake: undefined,
      saltIntake: undefined,
      physicalActivity: undefined,
      sleepQuality: undefined,
    },
  });

  function onSubmit(data: FormData) {
    let score = 0;
    const heightInMeters = data.height / 100;
    const bmi = data.weight / (heightInMeters * heightInMeters);

    if (data.hasDiabetes === "ya") score += 3;
    if (data.hasHypertension === "ya") score += 2;
    if (data.usesNsaids === "ya") score += 2;

    if (data.hasSwelling === "ya") score += 1;
    if (data.urinationFrequency !== "normal") score += 1;
    if (data.hasWeaknessOrNausea === "ya") score += 1;
    
    if (bmi > 25) score += 1; 

    if (data.saltIntake === 'tinggi') score += 1;
    if (data.physicalActivity === 'jarang') score += 1;
    
    if (score >= 6) { 
      setRiskLevel("Tinggi");
    } else if (score >= 3) {
      setRiskLevel("Sedang");
    } else {
      setRiskLevel("Rendah");
    }
     window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const onInvalid = () => {
    toast({
      variant: "destructive",
      title: "Data belum lengkap",
      description: "Silakan periksa kembali isian Anda. Beberapa data wajib diisi.",
    });
  };

  const getRiskColor = (risk: RiskLevel | null) => {
    switch (risk) {
      case "Rendah":
        return "border-green-500 text-green-700 dark:text-green-400";
      case "Sedang":
        return "border-yellow-500 text-yellow-700 dark:text-yellow-400";
      case "Tinggi":
        return "border-red-500 text-red-700 dark:text-red-400";
      default:
        return "";
    }
  };
  
  const questions: {name: "hasDiabetes" | "usesNsaids" | "hasHypertension" | "hasSwelling" | "hasWeaknessOrNausea"; label: string; infoText: string}[] = [
    { name: "hasDiabetes", label: "Apakah Anda memiliki riwayat diabetes?", infoText: "Diabetes (kencing manis) adalah salah satu penyebab utama penyakit ginjal." },
    { name: "usesNsaids", label: "Apakah Anda rutin minum obat anti-nyeri (NSAID)?", infoText: "Obat Anti-Inflamasi Non-Steroid seperti ibuprofen, jika digunakan rutin tanpa pengawasan, dapat merusak ginjal." },
    { name: "hasHypertension", label: "Apakah Anda memiliki riwayat tekanan darah tinggi?", infoText: "Hipertensi yang tidak terkontrol dapat merusak pembuluh darah di ginjal." },
    { name: "hasSwelling", label: "Apakah ada bengkak pada kaki/pergelangan Anda?", infoText: "Pembengkakan (edema) bisa menjadi tanda ginjal kesulitan membuang kelebihan cairan." },
    { name: "hasWeaknessOrNausea", label: "Apakah Anda sering merasa lemas atau mual?", infoText: "Penumpukan racun dalam tubuh akibat fungsi ginjal yang menurun dapat menyebabkan rasa lemas dan mual." },
  ];

  return (
    <div className="animate-fade-in-up">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Skrining Awal Risiko Ginjal
        </h1>
        <p className="mt-2 text-muted-foreground">
          Jawab beberapa pertanyaan untuk memahami potensi risiko awal penyakit ginjal.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-xl">
        {!riskLevel ? (
          <Card>
            <CardHeader>
              <CardTitle>Kuesioner Faktor Risiko</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit, onInvalid)}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Usia
                            <InfoPopover text="Usia Anda saat ini. Faktor usia memengaruhi risiko penyakit ginjal." />
                          </FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="Contoh: 40" {...field} value={field.value ?? ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Jenis Kelamin
                            <InfoPopover text="Beberapa risiko kesehatan dapat sedikit berbeda antara pria dan wanita." />
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih jenis kelamin" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="pria">Pria</SelectItem>
                              <SelectItem value="wanita">Wanita</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                     <FormField
                      control={form.control}
                      name="weight"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Berat Badan (kg)
                            <InfoPopover text="Berat badan berlebih (obesitas) meningkatkan risiko diabetes dan tekanan darah tinggi." />
                          </FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="Contoh: 65" {...field} value={field.value ?? ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="height"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Tinggi Badan (cm)
                            <InfoPopover text="Tinggi badan digunakan bersama berat badan untuk menghitung Indeks Massa Tubuh (IMT)." />
                          </FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="Contoh: 170" {...field} value={field.value ?? ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  {questions.map((item) => (
                    <FormField
                      key={item.name}
                      control={form.control}
                      name={item.name}
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="flex items-center">
                            {item.label}
                            <InfoPopover text={item.infoText} />
                          </FormLabel>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                              <FormItem className="flex items-center space-x-2">
                                <FormControl><RadioGroupItem value="ya" /></FormControl>
                                <FormLabel className="font-normal">Ya</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-2">
                                <FormControl><RadioGroupItem value="tidak" /></FormControl>
                                <FormLabel className="font-normal">Tidak</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                  
                  <FormField
                    control={form.control}
                    name="urinationFrequency"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel className="flex items-center">
                            Frekuensi buang air kecil per hari?
                            <InfoPopover text="Perubahan frekuensi, terutama menjadi sangat sering atau sangat jarang, bisa menjadi indikasi masalah." />
                        </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih frekuensi" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1-2">1–2 kali</SelectItem>
                              <SelectItem value="3-4">3–4 kali</SelectItem>
                              <SelectItem value="normal">Normal (4-8 kali)</SelectItem>
                              <SelectItem value="sering">Sering (&gt;8 kali)</SelectItem>
                            </SelectContent>
                          </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Lifestyle Section */}
                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 text-lg font-semibold border-t pt-4"><Bed/> Pola Hidup (Opsional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-lg border p-4">
                      <FormField control={form.control} name="waterIntake" render={({ field }) => (
                          <FormItem>
                              <FormLabel>Konsumsi Air Harian</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Pilih konsumsi air"/></SelectTrigger></FormControl><SelectContent>
                                  <SelectItem value="kurang">Kurang dari 8 gelas</SelectItem>
                                  <SelectItem value="cukup">8-10 gelas</SelectItem>
                                  <SelectItem value="banyak">Lebih dari 10 gelas</SelectItem>
                              </SelectContent></Select>
                          </FormItem>
                      )} />
                      <FormField control={form.control} name="saltIntake" render={({ field }) => (
                          <FormItem>
                              <FormLabel>Konsumsi Garam</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Pilih konsumsi garam"/></SelectTrigger></FormControl><SelectContent>
                                  <SelectItem value="tinggi">Tinggi (sering makanan asin)</SelectItem>
                                  <SelectItem value="sedang">Sedang</SelectItem>
                                  <SelectItem value="rendah">Rendah (menghindari garam)</SelectItem>
                              </SelectContent></Select>
                          </FormItem>
                      )} />
                      <FormField control={form.control} name="physicalActivity" render={({ field }) => (
                          <FormItem>
                              <FormLabel>Aktivitas Fisik per Minggu</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Pilih frekuensi aktivitas"/></SelectTrigger></FormControl><SelectContent>
                                  <SelectItem value="jarang">Jarang / tidak pernah</SelectItem>
                                  <SelectItem value="kadang">1-2 kali</SelectItem>
                                  <SelectItem value="rutin">3-5 kali</SelectItem>
                                  <SelectItem value="sering">Lebih dari 5 kali</SelectItem>
                              </SelectContent></Select>
                          </FormItem>
                      )} />
                      <FormField control={form.control} name="sleepQuality" render={({ field }) => (
                          <FormItem>
                              <FormLabel>Kualitas Tidur</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Pilih kualitas tidur"/></SelectTrigger></FormControl><SelectContent>
                                  <SelectItem value="buruk">Buruk</SelectItem>
                                  <SelectItem value="cukup">Cukup</SelectItem>
                                  <SelectItem value="baik">Baik</SelectItem>
                              </SelectContent></Select>
                          </FormItem>
                      )} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button type="submit" className="w-full">
                      Nilai Risiko Saya
                    </Button>
                    <Button variant="link" size="sm" asChild className="w-full">
                      <Link href="/disclaimer">
                        <ShieldAlert className="h-4 w-4 mr-2"/>
                        Metodologi & Informasi Penting
                      </Link>
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <Card className={`animate-fade-in border-2 ${getRiskColor(riskLevel)}`}>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                {riskSuggestions[riskLevel].title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 text-center">
              <p className="text-lg font-bold">Risiko {riskLevel}</p>
              <p className="text-muted-foreground">
                {riskSuggestions[riskLevel].suggestion}
              </p>

              {riskLevel !== 'Rendah' && (
                 <Button asChild>
                    <Link href="/advanced-screening">
                    Lakukan Skrining Lanjutan
                    <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              )}

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Peringatan</AlertTitle>
                <AlertDescription>
                  Alat ini memberikan penilaian risiko awal dan bukan pengganti nasihat medis profesional.
                </AlertDescription>
              </Alert>

              <Button variant="outline" onClick={() => {
                setRiskLevel(null);
                form.reset();
              }}>
                Mulai dari Awal
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

    

    