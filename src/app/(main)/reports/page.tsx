"use client";

import { useState } from "react";
import { Download, Calendar } from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { profitLossData, cashFlowData } from "@/lib/dummy-data";
import { formatRupiah, formatNumber } from "@/lib/utils";
import { usePreview } from "@/hooks/use-preview";

export default function ReportsPage() {
    const [period, setPeriod] = useState("q1");
    const { previewMode } = usePreview();
    const isMobile = previewMode === "mobile";

    const totalRevenue = profitLossData.revenue.reduce((s, r) => s + r.amount, 0);
    const totalCogs = profitLossData.cogs.reduce((s, r) => s + r.amount, 0);
    const grossProfit = totalRevenue - totalCogs;
    const totalOpex = profitLossData.operatingExpenses.reduce((s, r) => s + r.amount, 0);
    const netProfit = grossProfit - totalOpex;

    const cfChartData = cashFlowData.map((m) => ({
        month: m.month,
        operating: m.income - m.expense,
        investing: -(m.expense * 0.15),
        financing: m.income * 0.05,
    }));

    return (
        <div className={`space-y-5 mx-auto animate-fade-in ${isMobile ? "max-w-sm" : "max-w-[1400px]"}`}>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <Select value={period} onValueChange={setPeriod}>
                    <SelectTrigger className="w-[200px] h-9 rounded-lg">
                        <Calendar className="h-3.5 w-3.5 mr-1.5" />
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                        <SelectItem value="month">Bulan ini</SelectItem>
                        <SelectItem value="last_month">Bulan lalu</SelectItem>
                        <SelectItem value="q1">Kuartal 1 (Jan-Mar)</SelectItem>
                        <SelectItem value="q2">Kuartal 2 (Apr-Jun)</SelectItem>
                        <SelectItem value="year">Tahun ini</SelectItem>
                    </SelectContent>
                </Select>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2 h-9 rounded-lg text-xs">
                        <Download className="h-3.5 w-3.5" /> PDF
                    </Button>
                    <Button variant="outline" className="gap-2 h-9 rounded-lg text-xs">
                        <Download className="h-3.5 w-3.5" /> Excel
                    </Button>
                </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="pl" className="space-y-4">
                <TabsList className="bg-muted/40 rounded-xl p-1 h-10">
                    <TabsTrigger value="pl" className="rounded-lg text-xs font-medium data-[state=active]:shadow-sm">
                        Laba Rugi (P&L)
                    </TabsTrigger>
                    <TabsTrigger value="cashflow" className="rounded-lg text-xs font-medium data-[state=active]:shadow-sm">
                        Arus Kas
                    </TabsTrigger>
                </TabsList>

                {/* P&L */}
                <TabsContent value="pl">
                    <Card className="border-0 shadow-sm overflow-hidden">
                        <CardHeader className="pb-2 px-5 pt-5">
                            <CardTitle className="text-[15px] font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                                Laporan Laba Rugi
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-0 pb-0">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-muted/30 hover:bg-muted/30">
                                        <TableHead className="text-xs pl-5">Akun</TableHead>
                                        <TableHead className="text-xs text-right pr-5">Jumlah</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {/* Revenue */}
                                    <TableRow className="bg-emerald-50/50 dark:bg-emerald-400/5 hover:bg-emerald-50/50">
                                        <TableCell className="font-semibold text-emerald-700 dark:text-emerald-400 pl-5 text-[13px]">Pendapatan</TableCell>
                                        <TableCell />
                                    </TableRow>
                                    {profitLossData.revenue.map((r) => (
                                        <TableRow key={r.name}>
                                            <TableCell className="pl-10 text-muted-foreground text-[13px]">{r.name}</TableCell>
                                            <TableCell className="text-right tabular-nums text-[13px] pr-5">{formatRupiah(r.amount)}</TableCell>
                                        </TableRow>
                                    ))}
                                    <TableRow className="border-t-2">
                                        <TableCell className="font-semibold pl-5 text-[13px]">Total Pendapatan</TableCell>
                                        <TableCell className="text-right font-bold tabular-nums text-emerald-700 dark:text-emerald-400 pr-5 text-[13px]">{formatRupiah(totalRevenue)}</TableCell>
                                    </TableRow>

                                    {/* COGS */}
                                    <TableRow className="bg-rose-50/50 dark:bg-rose-400/5 hover:bg-rose-50/50">
                                        <TableCell className="font-semibold text-rose-600 dark:text-rose-400 pl-5 text-[13px]">Harga Pokok Penjualan (HPP)</TableCell>
                                        <TableCell />
                                    </TableRow>
                                    {profitLossData.cogs.map((r) => (
                                        <TableRow key={r.name}>
                                            <TableCell className="pl-10 text-muted-foreground text-[13px]">{r.name}</TableCell>
                                            <TableCell className="text-right tabular-nums text-[13px] pr-5">({formatRupiah(r.amount)})</TableCell>
                                        </TableRow>
                                    ))}

                                    {/* Gross */}
                                    <TableRow className="bg-primary/5 border-t-2">
                                        <TableCell className="font-bold text-primary pl-5">Laba Kotor</TableCell>
                                        <TableCell className="text-right font-bold tabular-nums text-primary pr-5">{formatRupiah(grossProfit)}</TableCell>
                                    </TableRow>

                                    {/* Opex */}
                                    <TableRow className="bg-amber-50/50 dark:bg-amber-400/5 hover:bg-amber-50/50">
                                        <TableCell className="font-semibold text-amber-600 dark:text-amber-400 pl-5 text-[13px]">Biaya Operasional</TableCell>
                                        <TableCell />
                                    </TableRow>
                                    {profitLossData.operatingExpenses.map((r) => (
                                        <TableRow key={r.name}>
                                            <TableCell className="pl-10 text-muted-foreground text-[13px]">{r.name}</TableCell>
                                            <TableCell className="text-right tabular-nums text-[13px] pr-5">({formatRupiah(r.amount)})</TableCell>
                                        </TableRow>
                                    ))}

                                    {/* Net */}
                                    <TableRow className="border-t-2 bg-primary/10">
                                        <TableCell className="font-bold text-base pl-5">Laba Bersih</TableCell>
                                        <TableCell className={`text-right font-bold text-base tabular-nums pr-5 ${netProfit >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-destructive"
                                            }`}>
                                            {formatRupiah(netProfit)}
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Cash Flow */}
                <TabsContent value="cashflow">
                    <Card className="border-0 shadow-sm">
                        <CardHeader className="pb-2 px-5 pt-5">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-[15px] font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                                    Arus Kas per Bulan
                                </CardTitle>
                                <div className="flex items-center gap-3 text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <div className="h-2 w-2 rounded-sm" style={{ background: 'oklch(0.56 0.22 260)' }} />
                                        <span className="text-muted-foreground">Operasi</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="h-2 w-2 rounded-sm" style={{ background: 'oklch(0.68 0.18 35)' }} />
                                        <span className="text-muted-foreground">Investasi</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="h-2 w-2 rounded-sm" style={{ background: 'oklch(0.62 0.19 155)' }} />
                                        <span className="text-muted-foreground">Pendanaan</span>
                                    </div>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="px-2">
                            <div className="h-[320px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={cfChartData} margin={{ top: 10, right: 15, left: 5, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.005 270)" vertical={false} />
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.03 265)" }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "oklch(0.52 0.03 265)" }} tickFormatter={(v) => formatNumber(v)} width={50} />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "oklch(0.995 0.002 270)",
                                                borderColor: "oklch(0.92 0.008 270)",
                                                borderRadius: "12px",
                                                fontSize: "12px",
                                                boxShadow: "0 8px 24px oklch(0 0 0 / 0.1)",
                                                padding: "10px 14px",
                                            }}
                                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                            formatter={(value: any, name: any) => [
                                                `Rp ${formatNumber(Math.abs(Number(value)))}`,
                                                name === "operating" ? "Operasi" : name === "investing" ? "Investasi" : "Pendanaan",
                                            ]}
                                        />
                                        <Bar dataKey="operating" fill="oklch(0.56 0.22 260)" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="investing" fill="oklch(0.68 0.18 35)" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="financing" fill="oklch(0.62 0.19 155)" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
