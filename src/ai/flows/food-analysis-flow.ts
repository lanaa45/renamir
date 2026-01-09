
'use server';
/**
 * @fileOverview Flow AI untuk menganalisis gambar makanan dan memperkirakan
 * kandungan sodium, kalium, dan fosfornya.
 *
 * - analyzeFood - Fungsi utama yang diekspor untuk menganalisis makanan.
 * - FoodAnalysisInput - Tipe input untuk flow.
 * - FoodAnalysisOutput - Tipe output untuk flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FoodAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "Sebuah foto makanan dalam format data URI, harus menyertakan tipe MIME dan menggunakan enkode Base64. Format yang diharapkan: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FoodAnalysisInput = z.infer<typeof FoodAnalysisInputSchema>;

const FoodItemSchema = z.object({
  name: z.string().describe('Nama item makanan yang teridentifikasi.'),
  sodiumLevel: z.enum(['Rendah', 'Sedang', 'Tinggi']).describe('Perkiraan tingkat sodium.'),
  potassiumLevel: z.enum(['Rendah', 'Sedang', 'Tinggi']).describe('Perkiraan tingkat kalium.'),
  phosphorusLevel: z.enum(['Rendah', 'Sedang', 'Tinggi']).describe('Perkiraan tingkat fosfor.'),
  reasoning: z.string().describe('Penjelasan singkat mengapa levelnya diperkirakan seperti itu (misalnya, "diasinkan", "sayuran hijau").'),
});

const FoodAnalysisOutputSchema = z.object({
  foodItems: z.array(FoodItemSchema).describe('Daftar item makanan yang teridentifikasi dalam gambar.'),
  overallAssessment: z.string().describe('Ringkasan umum 2-3 kalimat tentang makanan tersebut dari perspektif diet ginjal.'),
});
export type FoodAnalysisOutput = z.infer<typeof FoodAnalysisOutputSchema>;

export async function analyzeFood(input: FoodAnalysisInput): Promise<FoodAnalysisOutput> {
  return foodAnalysisFlow(input);
}

const foodAnalysisPrompt = ai.definePrompt({
  name: 'foodAnalysisPrompt',
  input: { schema: FoodAnalysisInputSchema },
  output: { schema: FoodAnalysisOutputSchema },
  prompt: `Anda adalah seorang ahli gizi virtual yang berspesialisasi dalam diet untuk pasien penyakit ginjal.
Tugas Anda adalah menganalisis gambar makanan yang diberikan.

Identifikasi setiap komponen utama makanan dalam gambar. Untuk setiap komponen, berikan perkiraan tingkat SODIUM, KALIUM, dan FOSFOR dalam kategori: Rendah, Sedang, atau Tinggi.
Berikan juga alasan singkat untuk setiap penilaian Anda.

Setelah menganalisis semua komponen, berikan penilaian keseluruhan (overallAssessment) dalam 2-3 kalimat, menjelaskan apakah makanan ini secara umum direkomendasikan untuk diet ginjal dan mengapa.

Jika gambar tidak terlihat seperti makanan, kembalikan array foodItems yang kosong.

Gambar Makanan: {{media url=photoDataUri}}`,
});

const foodAnalysisFlow = ai.defineFlow(
  {
    name: 'foodAnalysisFlow',
    inputSchema: FoodAnalysisInputSchema,
    outputSchema: FoodAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await foodAnalysisPrompt(input);
    if (!output) {
      throw new Error('Gagal mendapatkan hasil analisis dari AI.');
    }
    return output;
  }
);
