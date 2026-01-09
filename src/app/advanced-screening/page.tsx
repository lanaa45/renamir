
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Gauge, Info, HeartPulse, Droplet, User, Activity, Bed, PlusCircle, MinusCircle, ShieldAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const formSchema = z.object({
  // User Info for eGFR calculation
  age: z.coerce.number({ required_error: "Usia harus diisi." }).min(18, "Harus 18 tahun atau lebih").max(120),
  sex: z.enum(["wanita", "pria"], { required_error: "Jenis kelamin harus diisi." }),

  // Clinical Data
  diabetesDuration: z.coerce.number().optional(),
  fastingGlucose: z.coerce.number({ required_error: "Gula darah puasa harus diisi." }),
  postMealGlucose: z.coerce.number({ required_error: "Gula darah setelah makan harus diisi." }),
  hba1c: z.coerce.number({ required_error: "HbA1c harus diisi." }),
  systolicBP: z.coerce.number({ required_error: "Tekanan darah sistol harus diisi." }),
  diastolicBP: z.coerce.number({ required_error: "Tekanan darah diastol harus diisi." }),
  
  // Kidney Exam
  serumCreatinine: z.coerce.number({ required_error: "Kreatinin serum harus diisi untuk menghitung eGFR." }).min(0.1, "Nilai terlalu rendah").max(20, "Nilai terlalu tinggi"),
  urineAlbumin: z.coerce.number({ required_error: "Albumin urin harus diisi." }),
  
  // Symptoms
  symptoms: z.array(z.string()).optional(),

  // Lifestyle
  waterIntake: z.string().optional(),
  saltIntake: z.string().optional(),
  physicalActivity: z.string().optional(),
  sleepQuality: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface ScreeningResult {
  eGFR: number;
  albuminCategory: string;
  riskCategory: string;
  diabetesRisk: string;
  hypertensionRisk: string;
  summary: string;
  recommendations: string[];
}

const symptomsList = [
  { id: "mudah_lelah", label: "Mudah lelah" },
  { id: "nafsu_makan_turun", label: "Nafsu makan menurun" },
  { id: "bengkak_kaki", label: "Pembengkakan kaki" },
  { id: "bak_sedikit", label: "Buang air kecil sedikit" },
  { id: "bak_berbusa", label: "Buang air kecil berbusa" },
  { id: "nyeri_pinggang", label: "Nyeri pinggang" },
];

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

export default function AdvancedScreeningPage() {
  const [result, setResult] = useState<ScreeningResult | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
      sex: undefined,
      diabetesDuration: undefined,
      fastingGlucose: undefined,
      postMealGlucose: undefined,
      hba1c: undefined,
      systolicBP: undefined,
      diastolicBP: undefined,
      serumCreatinine: undefined,
      urineAlbumin: undefined,
      symptoms: [],
      waterIntake: undefined,
      saltIntake: undefined,
      physicalActivity: undefined,
      sleepQuality: undefined,
    },
  });

  const calculateEGFR = (data: Partial<FormData>): number | null => {
    const { serumCreatinine, age, sex } = data;
    if (serumCreatinine === undefined || age === undefined || !sex) return null;
    
    const k = sex === "wanita" ? 0.7 : 0.9;
    const alpha = sex === "wanita" ? -0.241 : -0.302;
    const scr_over_k = serumCreatinine / k;
    
    const eGFR =
      142 *
      Math.pow(Math.min(scr_over_k, 1), alpha) *
      Math.pow(Math.max(scr_over_k, 1), -1.200) *
      Math.pow(0.9938, age) *
      (sex === "wanita" ? 1.012 : 1);
      
    return Math.round(eGFR);
  };
  
  const analyzeResult = (data: FormData, eGFR: number | null): ScreeningResult => {
    let riskCategory = "Ginjal Normal";
    let summary = "";
    let recommendations: string[] = [];

    let albuminCategory = "A1: Normal (<30 mg/g)";
    if (data.urineAlbumin > 300) {
      albuminCategory = "A3: Sangat Meningkat (>300 mg/g)";
    } else if (data.urineAlbumin >= 30) {
      albuminCategory = "A2: Meningkat (30-300 mg/g)";
    }
    
    if (eGFR !== null) {
        if (eGFR >= 90) {
            riskCategory = (albuminCategory !== "A1: Normal (<30 mg/g)") ? "Risiko CKD (Stadium G1)" : "Risiko Rendah (Normal)";
        } else if (eGFR >= 60) {
            riskCategory = "Risiko CKD (Stadium G2)";
        } else if (eGFR >= 45) {
            riskCategory = "Risiko Sedang-Tinggi (Stadium G3a)";
        } else if (eGFR >= 30) {
            riskCategory = "Risiko Tinggi (Stadium G3b)";
        } else if (eGFR >= 15){
            riskCategory = "Risiko Sangat Tinggi (Stadium G4)";
        } else {
            riskCategory = "Gagal Ginjal (Stadium G5)";
        }
    } else if (albuminCategory !== "A1: Normal (<30 mg/g)") {
         riskCategory = "Risiko CKD (Stadium tidak dapat ditentukan tanpa eGFR)";
    }

    let diabetesRisk = "Normal";
    if (data.fastingGlucose < 70) {
      diabetesRisk = "Gula Darah Rendah";
    } else if (data.hba1c >= 6.5 || data.fastingGlucose >= 126 || data.postMealGlucose >= 200) {
      diabetesRisk = "Diabetes Terdeteksi";
    } else if (data.hba1c >= 5.7 || data.fastingGlucose >= 100 || data.postMealGlucose >= 140) {
      diabetesRisk = "Pre-diabetes";
    }

    let hypertensionRisk = "Normal";
    if (data.systolicBP >= 180 || data.diastolicBP >= 120) {
        hypertensionRisk = "Krisis Hipertensi";
    } else if (data.systolicBP >= 140 || data.diastolicBP >= 90) {
        hypertensionRisk = "Hipertensi Derajat 2";
    } else if ((data.systolicBP >= 130 && data.systolicBP <= 139) || (data.diastolicBP >= 80 && data.diastolicBP <= 89)) {
        hypertensionRisk = "Hipertensi Derajat 1";
    } else if (data.systolicBP >= 120 && data.systolicBP <= 129 && data.diastolicBP < 80) {
        hypertensionRisk = "Pra-hipertensi";
    } else if (data.systolicBP < 90 || data.diastolicBP < 60) {
        hypertensionRisk = "Tekanan Darah Rendah";
    }

    if (riskCategory.includes("Gagal Ginjal")) {
        summary = `Hasil Anda menunjukkan kondisi gagal ginjal. Ini adalah kondisi medis serius yang memerlukan penanganan segera.`;
        recommendations.push("Segera konsultasikan dengan dokter spesialis ginjal (nefrolog) untuk memulai terapi pengganti ginjal (cuci darah atau persiapan transplantasi).");
    } else if (riskCategory.includes("Sangat Tinggi")) {
        summary = `Hasil Anda menunjukkan risiko yang sangat tinggi untuk progresi penyakit ginjal. Fungsi ginjal Anda sudah sangat menurun.`;
        recommendations.push("Sangat disarankan untuk segera berkonsultasi dengan dokter atau ahli ginjal (nefrolog).", "Persiapan untuk terapi pengganti ginjal mungkin perlu didiskusikan.", "Fokus pada kontrol ketat gula darah dan tekanan darah sesuai standar PERKENI/AHA.");
    } else if (riskCategory.includes("Tinggi")) {
        summary = `Hasil Anda menunjukkan risiko tinggi penyakit ginjal kronis. Ini adalah kondisi serius yang memerlukan perhatian medis.`;
        recommendations.push("Sangat disarankan untuk segera berkonsultasi dengan dokter atau ahli ginjal (nefrolog).", "Lakukan pemeriksaan laboratorium lengkap sesuai anjuran dokter.", "Patuhi pengobatan untuk diabetes dan hipertensi secara ketat.");
    } else if (riskCategory.includes("Sedang-Tinggi")) {
        summary = `Hasil Anda menunjukkan penurunan fungsi ginjal tingkat sedang. Anda berada pada risiko untuk perburukan kondisi.`;
        recommendations.push("Diskusikan hasil ini dengan dokter Anda untuk evaluasi lebih lanjut.", "Penting untuk mengontrol faktor risiko seperti gula darah (target HbA1c <7% sesuai PERKENI) dan tekanan darah (target <130/80 mmHg).", "Ulangi pemeriksaan eGFR dan albuminuria secara berkala sesuai anjuran dokter.");
    } else if (riskCategory.includes("Risiko CKD")) {
        summary = `Meskipun fungsi ginjal Anda mungkin masih baik (stadium awal), adanya albuminuria atau penurunan eGFR ringan menunjukkan risiko untuk pengembangan penyakit ginjal.`;
        recommendations.push("Diskusikan hasil ini dengan dokter Anda untuk evaluasi lebih lanjut.", "Penting untuk mengontrol faktor risiko seperti gula darah dan tekanan darah.", "Ulangi pemeriksaan urin untuk microalbumin secara berkala.");
    } else {
        summary = `Hasil skrining Anda menunjukkan fungsi ginjal yang normal saat ini. Pertahankan gaya hidup sehat untuk menjaga kesehatan ginjal Anda.`;
        recommendations.push("Lanjutkan pola hidup sehat: minum cukup air, batasi garam, dan aktif bergerak.", "Lakukan kontrol rutin tahunan dengan dokter Anda.", "Terus pantau gula darah dan tekanan darah secara berkala.");
    }
    
    if (diabetesRisk.includes("Diabetes") || diabetesRisk.includes("Pre-diabetes")){
        recommendations.push("Konsultasikan dengan dokter mengenai hasil gula darah Anda untuk diagnosis dan penatalaksanaan diabetes (target HbA1c <7% sesuai PERKENI).");
    }
    if (hypertensionRisk.includes("Krisis Hipertensi")){
        recommendations.push("Tekanan darah Anda sangat tinggi (Krisis Hipertensi). SEGERA cari pertolongan medis darurat.");
    } else if (hypertensionRisk.includes("Hipertensi")){
        recommendations.push("Kontrol tekanan darah Anda secara rutin dan diskusikan dengan dokter mengenai perlunya pengobatan hipertensi (target <130/80 mmHg).");
    }
    if (diabetesRisk === "Gula Darah Rendah") {
      recommendations.push("Gula darah Anda tergolong rendah (hipoglikemia). Diskusikan dengan dokter untuk mencari penyebabnya.");
    }
    if (hypertensionRisk === "Tekanan Darah Rendah") {
      recommendations.push("Tekanan darah Anda tergolong rendah (hipotensi). Jika disertai gejala seperti pusing, konsultasikan dengan dokter.");
    }

    return { 
        eGFR: eGFR || 0,
        albuminCategory,
        riskCategory,
        diabetesRisk,
        hypertensionRisk,
        summary,
        recommendations,
     };
  };

  function onSubmit(data: FormData) {
    const eGFR = calculateEGFR(data);
    const analysisResult = analyzeResult(data, eGFR);
    setResult(analysisResult);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const onInvalid = (errors: any) => {
    toast({
      variant: "destructive",
      title: "Data belum lengkap",
      description: "Silakan periksa kembali isian Anda. Beberapa data wajib diisi.",
    });
  };

  const getRiskColor = (risk: string) => {
    if (risk.includes("Gagal Ginjal") || risk.includes("Sangat Tinggi") || risk.includes("Krisis Hipertensi")) return "bg-red-700 text-white";
    if (risk.includes("Tinggi") || risk.includes("Derajat 2")) return "bg-red-500 text-white";
    if (risk.includes("Sedang-Tinggi") || risk.includes("Derajat 1") || risk.includes("Pre-diabetes") || risk.includes("Terdeteksi")) return "bg-orange-500 text-white";
    if (risk.includes("Risiko CKD") || risk.includes("Pra-hipertensi")) return "bg-yellow-500 text-black";
    if (risk.includes("Rendah")) return "bg-blue-500 text-white";
    return "bg-green-500 text-white";
  };
  
  const resetForm = () => {
    form.reset({
      age: undefined,
      sex: undefined,
      diabetesDuration: undefined,
      fastingGlucose: undefined,
      postMealGlucose: undefined,
      hba1c: undefined,
      systolicBP: undefined,
      diastolicBP: undefined,
      serumCreatinine: undefined,
      urineAlbumin: undefined,
      symptoms: [],
      waterIntake: undefined,
      saltIntake: undefined,
      physicalActivity: undefined,
      sleepQuality: undefined,
    });
    setResult(null);
  }

  return (
    <div className="animate-fade-in-up">
       <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Skrining Lanjutan Kesehatan Ginjal
        </h1>
        <p className="mt-4 text-xs text-muted-foreground max-w-2xl mx-auto">
          Skrining ini menggunakan rumus eGFR CKD-EPI 2021 serta klasifikasi KDIGO untuk albuminuria dan stadium ginjal, dengan acuan standar ADA/PERKENI untuk diabetes dan AHA/JNC-8 untuk tekanan darah.
        </p>
      </div>

      <div className="mt-8">
        {!result ? (
        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="space-y-8">
                {/* User Info for eGFR */}
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-lg font-semibold"><User/> Data Diri (Untuk Perhitungan eGFR)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-lg border p-4">
                     <FormField control={form.control} name="age" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center">
                          Usia
                          <InfoPopover text="Gunakan usia Anda saat ini dalam tahun." />
                        </FormLabel>
                        <FormControl><Input type="number" placeholder="Contoh: 40" {...field} value={field.value ?? ''} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="sex" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center">
                          Jenis Kelamin
                          <InfoPopover text="Jenis kelamin biologis memengaruhi perhitungan eGFR." />
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Pilih jenis kelamin" /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="wanita">Wanita</SelectItem>
                            <SelectItem value="pria">Pria</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </div>

                {/* Clinical Data */}
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-lg font-semibold"><HeartPulse/> Data Klinis</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 rounded-lg border p-4">
                      <FormField control={form.control} name="diabetesDuration" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Durasi diabetes (tahun)
                            <InfoPopover text="Isi jika Anda memiliki riwayat diabetes. Kosongkan jika tidak." />
                          </FormLabel>
                          <FormControl><Input type="number" placeholder="Kosongkan jika tidak" {...field} onChange={e => field.onChange(e.target.value === '' ? undefined : +e.target.value)} value={field.value ?? ''} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="fastingGlucose" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Gula darah puasa (mg/dL)
                            <InfoPopover text="Normal: 70-99. Pre-diabetes: 100-125. Diabetes: >125." />
                          </FormLabel>
                          <FormControl><Input type="number" placeholder="Contoh: 90" {...field} value={field.value ?? ''} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="postMealGlucose" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Gula darah 2 jam setelah makan
                            <InfoPopover text="Normal: <140. Pre-diabetes: 140-199. Diabetes: >200." />
                          </FormLabel>
                          <FormControl><Input type="number" placeholder="Contoh: 120" {...field} value={field.value ?? ''} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                       <FormField control={form.control} name="hba1c" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            HbA1c terakhir (%)
                            <InfoPopover text="Normal: <5.7%. Pre-diabetes: 5.7-6.4. Diabetes: >=6.5." />
                          </FormLabel>
                           <FormControl><Input type="number" step="0.1" placeholder="Contoh: 5.5" {...field} value={field.value ?? ''} /></FormControl>
                           <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="systolicBP" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Tekanan darah sistol (mmHg)
                            <InfoPopover text="Angka atas. Normal: <120." />
                          </FormLabel>
                          <FormControl><Input type="number" placeholder="Contoh: 120" {...field} value={field.value ?? ''} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="diastolicBP" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            Tekanan darah diastol (mmHg)
                            <InfoPopover text="Angka bawah. Normal: <80." />
                          </FormLabel>
                          <FormControl><Input type="number" placeholder="Contoh: 80" {...field} value={field.value ?? ''} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                   </div>
                </div>

                {/* Kidney Exam */}
                 <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-lg font-semibold"><Droplet/> Pemeriksaan Ginjal</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-lg border p-4">
                       <FormField control={form.control} name="serumCreatinine" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center">
                              Kreatinin Serum Terakhir (mg/dL)
                              <InfoPopover text="Pria: 0.7-1.3. Wanita: 0.6-1.1. Nilai ini penting untuk eGFR." />
                            </FormLabel>
                            <FormControl><Input type="number" step="0.01" placeholder="Contoh: 1.0" {...field} value={field.value ?? ''} /></FormControl>
                            <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="urineAlbumin" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center">
                              Hasil Albumin Urin (mg/g)
                              <InfoPopover text="Normal (A1): <30. Meningkat (A2): 30-300. Sangat Meningkat (A3): >300." />
                            </FormLabel>
                            <FormControl><Input type="number" placeholder="Contoh: 20" {...field} value={field.value ?? ''} /></FormControl>
                            <FormMessage />
                        </FormItem>
                      )} />
                   </div>
                </div>

                {/* Symptoms */}
                 <div className="space-y-4">
                    <h3 className="flex items-center gap-2 text-lg font-semibold"><Activity/> Gejala yang Dirasakan (Opsional)</h3>
                    <div className="rounded-lg border p-4">
                        <FormField
                        control={form.control}
                        name="symptoms"
                        render={() => (
                            <FormItem>
                            <div className="mb-4">
                                <FormLabel className="text-base">Pilih semua gejala yang Anda rasakan:</FormLabel>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {symptomsList.map((item) => (
                                <FormField
                                key={item.id}
                                control={form.control}
                                name="symptoms"
                                render={({ field }) => {
                                    return (
                                    <FormItem
                                        key={item.id}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                        <FormControl>
                                        <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...(field.value || []), item.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                    (value) => value !== item.id
                                                    )
                                                )
                                            }}
                                        />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                        {item.label}
                                        </FormLabel>
                                    </FormItem>
                                    )
                                }}
                                />
                            ))}
                            </div>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                </div>
                
                 {/* Lifestyle */}
                <div className="space-y-4">
                   <h3 className="flex items-center gap-2 text-lg font-semibold"><Bed/> Pola Hidup (Opsional)</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg border p-4">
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
                    Analisis Hasil Saya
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
          <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Hasil Skrining Komprehensif Anda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg border p-4 space-y-4">
                  <div>
                      <h3 className="flex items-center gap-2 font-semibold text-lg"><Droplet/> Status Kesehatan Ginjal (Berdasarkan KDIGO)</h3>
                      <div className="mt-2 flex items-center gap-3">
                          <div className={`h-4 w-4 rounded-full ${getRiskColor(result.riskCategory).split(' ')[0]}`}></div>
                          <p className="text-lg font-bold">{result.riskCategory}</p>
                      </div>
                      <p className="mt-2 text-muted-foreground">{result.summary}</p>
                  </div>
                  <Separator/>
                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {result.eGFR > 0 && (
                        <div className="flex items-start justify-between rounded-lg border p-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Estimasi LFG (eGFR)</p>
                                <p className="text-3xl font-bold">{result.eGFR} <span className="text-base font-normal text-muted-foreground">mL/min/1.73m²</span></p>
                            </div>
                            <Gauge className="h-8 w-8 text-primary" />
                        </div>
                      )}
                      <div className="rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Kategori Albuminuria (KDIGO)</p>
                        <p className="text-xl font-bold">{result.albuminCategory}</p>
                      </div>
                  </div>
                </div>

                {/* Diabetes and Hypertension Risk */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base font-medium flex items-center gap-2">
                                <PlusCircle className="text-foreground" /> Risiko Diabetes
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className={`text-lg font-bold px-3 py-1 rounded-full text-center ${getRiskColor(result.diabetesRisk)}`}>
                                {result.diabetesRisk}
                            </p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="pb-2">
                             <CardTitle className="text-base font-medium flex items-center gap-2">
                                <MinusCircle className="text-foreground" /> Risiko Hipertensi
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className={`text-lg font-bold px-3 py-1 rounded-full text-center ${getRiskColor(result.hypertensionRisk)}`}>
                                {result.hypertensionRisk}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                 <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Rekomendasi untuk Anda</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {result.recommendations.map((rec, index) => (
                                <li key={index}>{rec}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Penting</AlertTitle>
                  <AlertDescription>
                    Hasil ini adalah analisis otomatis berdasarkan data yang Anda masukkan dan bukan merupakan diagnosis medis. Konsultasikan dengan dokter untuk interpretasi yang akurat dan penanganan lebih lanjut.
                  </AlertDescription>
                </Alert>

                 <Button variant="outline" onClick={resetForm} className="w-full">
                  Lakukan Skrining Baru
                </Button>
              </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

    
    

    