"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Users, Activity, TrendingUp, HeartPulse } from "lucide-react";

const summaryData = [
  { metric: "Total Pasien Diabetes", value: "19.5 Juta", change: "+5.4%", icon: <Users className="h-6 w-6 text-blue-500"/>, color: "bg-blue-100 dark:bg-blue-900/50" },
  { metric: "Total Pasien Gagal Ginjal", value: "2.1 Juta", change: "+3.2%", icon: <HeartPulse className="h-6 w-6 text-red-500"/>, color: "bg-red-100 dark:bg-red-900/50" },
  { metric: "Prevalensi Diabetes", value: "10.9%", change: "+0.2%", icon: <Activity className="h-6 w-6 text-orange-500"/>, color: "bg-orange-100 dark:bg-orange-900/50" },
  { metric: "Prevalensi Gagal Ginjal", value: "0.38%", change: "+0.1%", icon: <TrendingUp className="h-6 w-6 text-green-500"/>, color: "bg-green-100 dark:bg-green-900/50" },
];

const trendData = [
  { year: "2018", diabetes: 8.5, ckd: 0.3 },
  { year: "2019", diabetes: 9.1, ckd: 0.32 },
  { year: "2020", diabetes: 9.8, ckd: 0.34 },
  { year: "2021", diabetes: 10.2, ckd: 0.35 },
  { year: "2022", diabetes: 10.5, ckd: 0.37 },
  { year: "2023", diabetes: 10.9, ckd: 0.38 },
];

const provinceData = [
    { province: "DKI Jakarta", cases: 350000 },
    { province: "Jawa Barat", cases: 750000 },
    { province: "Jawa Tengah", cases: 680000 },
    { province: "Jawa Timur", cases: 720000 },
    { province: "Sumatera Utara", cases: 450000 },
];

const proportionData = [
  { name: "Diabetes Mellitus", value: 45, fill: "hsl(var(--chart-1))" },
  { name: "Penyakit Ginjal Kronis", value: 25, fill: "hsl(var(--chart-2))" },
  { name: "Hipertensi Penyerta", value: 30, fill: "hsl(var(--chart-3))" },
];

const rawData = [
  { indicator: "Prevalensi Diabetes (Riskesdas)", value: "10.9%", year: 2023, source: "Kemenkes RI" },
  { indicator: "Prevalensi Gagal Ginjal Kronis", value: "0.38%", year: 2018, source: "Riskesdas" },
  { indicator: "Angka Kematian akibat Diabetes", value: "41.8 per 100,000", year: 2019, source: "WHO" },
  { indicator: "Jumlah Peserta JKN-KIS", value: "267 Juta", year: 2023, source: "BPJS Kesehatan" },
];

export default function DashboardPage() {
  const chartConfig = {
    diabetes: { label: "Diabetes (%)", color: "hsl(var(--chart-1))" },
    ckd: { label: "Gagal Ginjal (%)", color: "hsl(var(--chart-2))" },
    cases: { label: "Jumlah Kasus", color: "hsl(var(--chart-1))" },
    "Diabetes Mellitus": { label: "Diabetes Mellitus" },
    "Penyakit Ginjal Kronis": { label: "Penyakit Ginjal Kronis" },
    "Hipertensi Penyerta": { label: "Hipertensi Penyerta" },
  };

  return (
    <div className="animate-fade-in-up">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
         Data Penyakit Ginjal Dan Diabetes Di Indonesia
        </h1>
        <p className="mt-2 text-muted-foreground">
          Data berasal dari sumber resmi terkait diabetes dan penyakit ginjal.
          Cek sumber resminya di bawah
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {summaryData.map((item, index) => (
            <Card key={index} className="transition-all hover:shadow-lg hover:-translate-y-1">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{item.metric}</CardTitle>
                    <div className={`p-2 rounded-full ${item.color}`}>
                      {item.icon}
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">{item.value}</div>
                    <p className="text-xs text-muted-foreground">{item.change} dari tahun lalu</p>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
         <Card>
          <CardHeader>
            <CardTitle>Tren Prevalensi Diabetes (2018-2023)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart accessibilityLayer data={trendData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis unit="%" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line type="monotone" dataKey="diabetes" stroke="var(--color-diabetes)" strokeWidth={2} dot={false} name="Diabetes" />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle>Tren Prevalensi Gagal Ginjal (2018-2023)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart accessibilityLayer data={trendData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis unit="%" domain={[0, 0.5]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line type="monotone" dataKey="ckd" stroke="var(--color-ckd)" strokeWidth={2} dot={false} name="Gagal Ginjal" />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Proporsi Penyakit Penyerta</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie data={proportionData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={80} />
                   <ChartLegend
                    content={<ChartLegendContent nameKey="name" />}
                    className="-translate-y-2"
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
        </Card>
        <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Distribusi Kasus Berdasarkan Provinsi (Estimasi)</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <BarChart accessibilityLayer data={provinceData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="province" tickLine={false} axisLine={false} tickMargin={8} angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="cases" fill="var(--color-cases)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Tabel Data dari Sumber Resmi</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Indikator</TableHead>
                    <TableHead>Angka</TableHead>
                    <TableHead>Tahun</TableHead>
                    <TableHead>Sumber</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rawData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{row.indicator}</TableCell>
                      <TableCell>{row.value}</TableCell>
                      <TableCell>{row.year}</TableCell>
                      <TableCell>{row.source}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
