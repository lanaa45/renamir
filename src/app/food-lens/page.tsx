
"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { analyzeFood, type FoodAnalysisInput, type FoodAnalysisOutput } from "@/ai/flows/food-analysis-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { AlertCircle, Camera, Loader2, Sparkles, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  foodImage: z
    .custom<FileList>()
    .refine((files) => files?.length > 0, "Silakan pilih gambar makanan.")
    .refine((files) => files?.[0]?.type.startsWith("image/"), "File harus berupa gambar."),
});

type FormData = z.infer<typeof formSchema>;

const RiskBadge = ({ level }: { level: 'Rendah' | 'Sedang' | 'Tinggi' | string }) => {
  const levelLower = level.toLowerCase();
  let colorClasses = "bg-gray-200 text-gray-800";
  if (levelLower === 'rendah') colorClasses = "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
  else if (levelLower === 'sedang') colorClasses = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
  else if (levelLower === 'tinggi') colorClasses = "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
  
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorClasses}`}>{level}</span>;
};

export default function FoodLensPage() {
  const [result, setResult] = useState<FoodAnalysisOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setResult(null);

    try {
      const file = data.foodImage[0];
      const photoDataUri = await toBase64(file);
      
      const input: FoodAnalysisInput = { photoDataUri };
      const analysisResult = await analyzeFood(input);

      if (!analysisResult || !analysisResult.foodItems || analysisResult.foodItems.length === 0) {
        throw new Error("Analisis gagal atau tidak menemukan makanan pada gambar.");
      }

      setResult(analysisResult);
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analisis Gagal",
        description: "Tidak dapat menganalisis gambar. Pastikan gambar jelas dan coba lagi.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const resetForm = () => {
    form.reset();
    setPreview(null);
    setResult(null);
    setIsLoading(false);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Analisis Makanan (AI)
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Ambil foto makanan Anda dan biarkan AI menganalisis potensi risikonya untuk kesehatan ginjal.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-xl">
        {!result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Camera /> Unggah Foto Makanan</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="foodImage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pilih Gambar</FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              field.onChange(e.target.files);
                              handleImageChange(e);
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {preview && (
                    <div className="mt-4">
                      <p className="text-sm font-medium mb-2">Pratinjau Gambar:</p>
                      <Image
                        src={preview}
                        alt="Pratinjau makanan"
                        width={500}
                        height={300}
                        className="rounded-lg object-cover w-full aspect-video"
                      />
                    </div>
                  )}

                  <Alert>
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Tips Foto yang Baik</AlertTitle>
                    <AlertDescription>
                      Untuk hasil terbaik, pastikan foto Anda terang, fokus, dan menunjukkan makanan dengan jelas dari atas.
                    </AlertDescription>
                  </Alert>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Menganalisis...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Analisis dengan AI
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {isLoading && !result && (
          <div className="text-center p-8 space-y-4">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">AI sedang bekerja menganalisis makanan Anda... Ini mungkin memerlukan waktu beberapa saat.</p>
          </div>
        )}

        {result && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Hasil Analisis Makanan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Image
                    src={preview!}
                    alt="Makanan yang dianalisis"
                    width={500}
                    height={300}
                    className="rounded-lg object-cover w-full aspect-video mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Ringkasan Umum:</h3>
                <p className="text-muted-foreground text-sm">{result.overallAssessment}</p>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Detail Makanan:</h3>
                {result.foodItems.map((item, index) => (
                  <div key={index} className="border p-4 rounded-lg bg-background/50">
                    <p className="font-bold text-base mb-2">{item.name}</p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Natrium</p>
                            <RiskBadge level={item.sodiumLevel} />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Kalium</p>
                            <RiskBadge level={item.potassiumLevel} />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Fosfor</p>
                            <RiskBadge level={item.phosphorusLevel} />
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">{item.reasoning}</p>
                  </div>
                ))}
              </div>

              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Penting</AlertTitle>
                <AlertDescription>
                  Analisis ini adalah estimasi yang dibuat oleh AI dan BUKAN merupakan nasihat medis. Gunakan sebagai panduan awal dan selalu konsultasikan dengan ahli gizi atau dokter.
                </AlertDescription>
              </Alert>

              <Button variant="outline" onClick={resetForm} className="w-full">
                Analisis Gambar Lain
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
