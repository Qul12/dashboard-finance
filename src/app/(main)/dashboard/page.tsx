"use client";

import { useState } from "react";
import { Code, Download, MoreHorizontal, Trash2, Share, X, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTransactions } from "@/hooks/use-transactions";
import { usePreview } from "@/hooks/use-preview";
import { formatRupiah } from "@/lib/utils";
import { transactions as txData, cashFlowData, expenseCategories } from "@/lib/dummy-data";
import KpiCard from "@/components/dashboard/KpiCard";
import CashFlowChart from "@/components/dashboard/CashFlowChart";
import ExpenseDonut from "@/components/dashboard/ExpenseDonut";
import RecentTransactions from "@/components/dashboard/RecentTransactions";

const DASHBOARD_SOURCE = `// Dashboard Page — src/app/(main)/dashboard/page.tsx
// KPIs are computed dynamically from transaction data.
// Add, edit, or delete transactions and watch the KPIs update.

import KpiCard from "@/components/dashboard/KpiCard";
import CashFlowChart from "@/components/dashboard/CashFlowChart";
import ExpenseDonut from "@/components/dashboard/ExpenseDonut";
import RecentTransactions from "@/components/dashboard/RecentTransactions";

export default function DashboardPage() {
  const { kpiData } = useTransactions();
  const { previewMode } = usePreview();

  // KPI cards auto-calculate from transaction data
  const kpis = [
    { title: "Total Saldo", value: kpiData.totalSaldo, ... },
    { title: "Pemasukan Bulan Ini", value: kpiData.pemasukanBulanIni, ... },
    { title: "Pengeluaran Bulan Ini", value: kpiData.pengeluaranBulanIni, ... },
    { title: "Laba Bersih", value: kpiData.labaBersih, ... },
  ];

  return (
    <div>
      {kpis.map((kpi, i) => <KpiCard key={kpi.title} data={kpi} index={i} />)}
      <CashFlowChart />
      <ExpenseDonut />
      <RecentTransactions />
    </div>
  );
}`;

function generateCSV() {
    const header = "Tanggal,Deskripsi,Kategori,Tipe,Nominal,Status\n";
    const rows = txData.map(tx => `${tx.date},${tx.description},${tx.category},${tx.type},${tx.amount},${tx.status}`).join("\n");
    return header + rows;
}

function generateJSON() {
    return JSON.stringify({ exportDate: new Date().toISOString(), cashFlow: cashFlowData, expenseBreakdown: expenseCategories, transactions: txData }, null, 2);
}

function downloadFile(content: string, filename: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

export default function DashboardPage() {
    const { kpiData } = useTransactions();
    const { previewMode } = usePreview();
    const [showCode, setShowCode] = useState(false);
    const [copied, setCopied] = useState(false);

    const isMobile = previewMode === "mobile";

    const kpis = [
        { title: "Total Saldo", value: kpiData.totalSaldo, previousValue: kpiData.prevSaldo, prefix: "Rp", icon: "wallet" },
        { title: "Pemasukan Bulan Ini", value: kpiData.pemasukanBulanIni, previousValue: kpiData.prevPemasukan, prefix: "Rp", icon: "trending-up" },
        { title: "Pengeluaran Bulan Ini", value: kpiData.pengeluaranBulanIni, previousValue: kpiData.prevPengeluaran, prefix: "Rp", icon: "trending-down" },
        { title: "Laba Bersih", value: kpiData.labaBersih, previousValue: kpiData.prevLaba, prefix: "Rp", icon: "bar-chart" },
    ];

    const handleCopyCode = () => { navigator.clipboard.writeText(DASHBOARD_SOURCE); setCopied(true); setTimeout(() => setCopied(false), 2000); };
    const handleExport = () => downloadFile(generateJSON(), `findash-export-${new Date().toISOString().slice(0, 10)}.json`, "application/json");
    const handleDownload = () => downloadFile(generateCSV(), `findash-transactions-${new Date().toISOString().slice(0, 10)}.csv`, "text/csv");

    return (
        <div className="space-y-6 max-w-[1400px] mx-auto">
            {/* Actions toolbar */}
            <div className="flex items-center justify-end gap-1.5 animate-fade-in">
                <Button variant="ghost" size="sm" className="h-8 rounded-lg text-xs gap-1.5 hidden sm:flex" onClick={() => setShowCode(true)}>
                    <Code className="h-3.5 w-3.5" /> View Code
                </Button>
                <Button variant="ghost" size="sm" className="h-8 rounded-lg text-xs gap-1.5 hidden sm:flex" onClick={handleExport}>
                    <Share className="h-3.5 w-3.5" /> Export
                </Button>
                <Button variant="ghost" size="sm" className="h-8 rounded-lg text-xs gap-1.5 hidden sm:flex" onClick={handleDownload}>
                    <Download className="h-3.5 w-3.5" /> Download
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="rounded-xl w-44">
                        <DropdownMenuItem className="rounded-lg text-xs gap-2 sm:hidden" onClick={() => setShowCode(true)}>
                            <Code className="h-3.5 w-3.5" /> View Code
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg text-xs gap-2 sm:hidden" onClick={handleExport}>
                            <Share className="h-3.5 w-3.5" /> Export
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg text-xs gap-2 sm:hidden" onClick={handleDownload}>
                            <Download className="h-3.5 w-3.5" /> Download
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="sm:hidden" />
                        <DropdownMenuItem className="rounded-lg text-xs gap-2 text-destructive">
                            <Trash2 className="h-3.5 w-3.5" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* View Code Dialog */}
            {showCode && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowCode(false)} />
                    <div className="relative bg-card border rounded-2xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col animate-scale-in overflow-hidden">
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-muted/30">
                            <div className="flex items-center gap-2">
                                <Code className="h-4 w-4 text-primary" />
                                <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>dashboard/page.tsx</span>
                                <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md">TSX</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Button variant="ghost" size="sm" className="h-7 rounded-lg text-xs gap-1" onClick={handleCopyCode}>
                                    {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                                    {copied ? "Copied!" : "Copy"}
                                </Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={() => setShowCode(false)}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="flex-1 overflow-auto p-0">
                            <pre className="text-xs leading-relaxed p-5 font-mono overflow-x-auto">
                                <code>
                                    {DASHBOARD_SOURCE.split("\n").map((line, i) => (
                                        <div key={i} className="flex hover:bg-muted/30 -mx-5 px-5">
                                            <span className="select-none w-8 shrink-0 text-right text-muted-foreground/50 mr-4 tabular-nums">{i + 1}</span>
                                            <span className="flex-1 whitespace-pre">{line}</span>
                                        </div>
                                    ))}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            )}

            {/* Greeting */}
            <div className="animate-fade-in">
                <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                    Selamat Pagi, <span className="gradient-text">Fariqul</span> 👋
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">Berikut ringkasan keuangan perusahaan Anda hari ini.</p>
            </div>

            {/* Dynamic KPIs */}
            <div className={`grid gap-4 ${isMobile ? "grid-cols-1 max-w-sm mx-auto" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"}`}>
                {kpis.map((kpi, i) => (
                    <KpiCard key={kpi.title} data={kpi} index={i} />
                ))}
            </div>

            {/* Charts */}
            <div className={`grid gap-4 ${isMobile ? "grid-cols-1 max-w-sm mx-auto" : "grid-cols-1 lg:grid-cols-3"}`}>
                <div className={isMobile ? "" : "lg:col-span-2"}>
                    <CashFlowChart />
                </div>
                <div>
                    <ExpenseDonut />
                </div>
            </div>

            {/* Recent transactions */}
            <div className={isMobile ? "max-w-sm mx-auto" : ""}>
                <RecentTransactions />
            </div>
        </div>
    );
}
