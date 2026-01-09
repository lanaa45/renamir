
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
import { AlertCircle, Droplet, GlassWater, Repeat, ShieldAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const formSchema = z.object({
  weight: z.coerce.number({ required_error: "Berat badan harus diisi." }).min(10, "Berat badan tidak valid").max(200, "Berat badan tidak realistis"),
  age: z.coerce.number({ required_error: "Usia harus diisi." }).min(1, "Usia tidak valid").max(120, "Usia tidak realistis"),
  activityLevel: z.enum(["rendah", "sedang", "tinggi"], { required_error: "Tingkat aktivitas harus dipilih." }),
  climate: z.enum(["sejuk", "sedang", "panas"], { required_error: "Iklim harus dipilih." }),
  healthCondition: z.enum(["sehat", "demam_diare"], { required_error: "Kondisi kesehatan harus dipilih." }),
  specialCondition: z.enum(["tidak", "hamil", "menyusui"], { required_error: "Kondisi khusus harus dipilih." }),
});

type FormData = z.infer<typeof formSchema>;

interface WaterIntakeResult {
  liters: string;
  glasses: string;
  feedback: string;
}

export default function WaterCalculatorPage() {
  const [result, setResult] = useState<WaterIntakeResult | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weight: undefined,
      age: undefined,
      activityLevel: "sedang",
      climate: "sedang",
      healthCondition: "sehat",
      specialCondition: "tidak",
    },
  });

  const calculateWaterIntake = (data: FormData): WaterIntakeResult => {
    const { weight, age, activityLevel, climate, healthCondition, specialCondition } = data;
    
    // Base intake using a more standard formula (e.g., Holliday-Segar adjusted for adults)
    // For simplicity, we use a base of 30-35 ml/kg. Let's use 33 ml/kg.
    let baseIntake = weight * 33;

    // Age adjustment
    if (age > 60) {
      baseIntake *= 0.95; // Slightly less needed for older adults if not very active
    }

    // Activity level adjustment
    if (activityLevel === "sedang") {
      baseIntake += 400; 
    } else if (activityLevel === "tinggi") {
      baseIntake += 750;
    }

    // Climate adjustment
    if (climate === "panas") {
      baseIntake += 500;
    } else if (climate === "sejuk") {
      baseIntake -= 200;
    }

    // Health condition adjustment
    if (healthCondition === "demam_diare") {
      baseIntake += 600; // Increased need due to fluid loss
    }
    
    // Special condition adjustment
    if (specialCondition === "hamil") {
      baseIntake += 300;
    } else if (specialCondition === "menyusui") {
      baseIntake += 700;
    }
    
    // Ensure a minimum intake
    const finalIntake = Math.max(baseIntake, 1500);

    const liters = (finalIntake / 1000).toFixed(1);
    const glasses = (finalIntake / 250).toFixed(0); // Assuming 1 glass = 250 ml

    let feedback = `Berdasarkan data Anda (berat ${weight} kg, usia ${age} tahun, aktivitas ${activityLevel}, dalam iklim ${climate}), estimasi kebutuhan cairan harian Anda adalah sekitar ${liters} liter.`;
    
    if (healthCondition !== 'sehat' || specialCondition !== 'tidak') {
        feedback += " Kebutuhan ini telah disesuaikan dengan kondisi khusus yang Anda alami."
    } else {
        feedback += " Kebutuhan ini dapat bervariasi tergantung faktor lain seperti kelembapan udara."
    }

    return {
      liters,
      glasses,
      feedback,
    };
  };

  function onSubmit(data: FormData) {
    const calculationResult = calculateWaterIntake(data);
    setResult(calculationResult);
  }

  const onInvalid = () => {
    toast({
      variant: "destructive",
      title: "Data Tidak Lengkap",
      description: "Mohon isi semua kolom yang diperlukan untuk menghitung kebutuhan air Anda.",
    });
  };
  
  const resetCalculator = () => {
    form.reset();
    setResult(null);
  }

  return (
    <div className="animate-fade-in-up">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Kalkulator Kebutuhan Air Minum
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Hitung estimasi kebutuhan air harian Anda berdasarkan berat badan, usia, aktivitas, dan faktor lainnya untuk menjaga ginjal tetap sehat.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-xl">
        {!result ? (
            <Card>
                <CardHeader>
                <CardTitle>Masukkan Data Anda</CardTitle>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form
                    onSubmit={form.handleSubmit(onSubmit, onInvalid)}
                    className="space-y-6"
                    >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                          control={form.control}
                          name="weight"
                          render={({ field }) => (
                          <FormItem>
                              <FormLabel>Berat Badan (kg)</FormLabel>
                              <FormControl>
                              <Input type="number" placeholder="Contoh: 65" {...field} value={field.value ?? ''} />
                              </FormControl>
                              <FormMessage />
                          </FormItem>
                          )}
                      />
                       <FormField
                          control={form.control}
                          name="age"
                          render={({ field }) => (
                          <FormItem>
                              <FormLabel>Usia (tahun)</FormLabel>
                              <FormControl>
                              <Input type="number" placeholder="Contoh: 30" {...field} value={field.value ?? ''} />
                              </FormControl>
                              <FormMessage />
                          </FormItem>
                          )}
                      />
                    </div>

                    <FormField
                        control={form.control}
                        name="activityLevel"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tingkat Aktivitas Harian</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Pilih tingkat aktivitas" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="rendah">Rendah (Pekerjaan kantor, sedikit olahraga)</SelectItem>
                                <SelectItem value="sedang">Sedang (Aktivitas ringan, olahraga 1-3x/minggu)</SelectItem>
                                <SelectItem value="tinggi">Tinggi (Pekerjaan fisik, olahraga intens 4x+/minggu)</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="climate"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Iklim / Cuaca Saat Ini</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Pilih iklim" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="sejuk">Sejuk / Dingin</SelectItem>
                                <SelectItem value="sedang">Sedang / Suhu Ruangan</SelectItem>
                                <SelectItem value="panas">Panas / Terik</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                     <FormField
                        control={form.control}
                        name="healthCondition"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Kondisi Kesehatan Saat Ini</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Pilih kondisi kesehatan" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="sehat">Sehat</SelectItem>
                                <SelectItem value="demam_diare">Demam atau Diare</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                     <FormField
                        control={form.control}
                        name="specialCondition"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Kondisi Khusus (untuk wanita)</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Pilih kondisi khusus" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="tidak">Tidak Ada</SelectItem>
                                <SelectItem value="hamil">Hamil</SelectItem>
                                <SelectItem value="menyusui">Menyusui</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />


                    <div className="space-y-3 !mt-8">
                      <Button type="submit" className="w-full">
                          Hitung Kebutuhan Air Saya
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
            <Card className="animate-fade-in text-center">
                <CardHeader>
                    <CardTitle>Hasil Rekomendasi Anda</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex justify-center items-center gap-8">
                        <div className="flex flex-col items-center gap-2">
                             <Droplet className="h-12 w-12 text-blue-500" />
                             <p className="text-4xl font-bold">{result.liters}</p>
                             <p className="text-muted-foreground">Liter/hari</p>
                        </div>
                         <div className="flex flex-col items-center gap-2">
                             <GlassWater className="h-12 w-12 text-blue-400" />
                             <p className="text-4xl font-bold">~{result.glasses}</p>
                             <p className="text-muted-foreground">Gelas (@250 ml)</p>
                        </div>
                    </div>
                    <p className="text-muted-foreground px-4">
                        {result.feedback}
                    </p>

                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Perhatian</AlertTitle>
                        <AlertDescription>
                            Hasil ini adalah estimasi ilmiah dan bukan diagnosis medis. Kebutuhan cairan dapat bervariasi. Konsultasikan dengan dokter jika Anda memiliki kondisi medis tertentu (terutama penyakit jantung atau ginjal).
                        </AlertDescription>
                    </Alert>

                     <Button variant="outline" onClick={resetCalculator} className="w-full">
                        <Repeat className="mr-2 h-4 w-4"/> Hitung Ulang
                    </Button>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

    