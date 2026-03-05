"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cashFlowData } from "@/lib/dummy-data";
import { formatNumber } from "@/lib/utils";

export default function CashFlowChart() {
    return (
        <Card className="border-0 shadow-sm animate-fade-in stagger-3 opacity-0 card-hover">
            <CardHeader className="pb-2 px-5 pt-5">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-[15px] font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                        Arus Kas 12 Bulan
                    </CardTitle>
                    <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            <span className="text-muted-foreground">Pemasukan</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full" style={{ background: 'oklch(0.68 0.18 35)' }} />
                            <span className="text-muted-foreground">Pengeluaran</span>
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pb-4 px-2">
                <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={cashFlowData} margin={{ top: 5, right: 15, left: 5, bottom: 0 }}>
                            <defs>
                                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="oklch(0.56 0.22 260)" stopOpacity={0.25} />
                                    <stop offset="100%" stopColor="oklch(0.56 0.22 260)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="oklch(0.68 0.18 35)" stopOpacity={0.2} />
                                    <stop offset="100%" stopColor="oklch(0.68 0.18 35)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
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
                                    `Rp ${formatNumber(Number(value))}`,
                                    name === "income" ? "Pemasukan" : "Pengeluaran",
                                ]}
                            />
                            <Area type="monotone" dataKey="income" stroke="oklch(0.56 0.22 260)" strokeWidth={2.5} fill="url(#incomeGrad)" dot={false} activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }} />
                            <Area type="monotone" dataKey="expense" stroke="oklch(0.68 0.18 35)" strokeWidth={2} fill="url(#expenseGrad)" dot={false} activeDot={{ r: 4, strokeWidth: 2, stroke: "#fff" }} strokeDasharray="6 3" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
