"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTransactions } from "@/hooks/use-transactions";
import { formatRupiah } from "@/lib/utils";

const COLORS = [
    "oklch(0.56 0.22 260)",
    "oklch(0.62 0.19 155)",
    "oklch(0.68 0.18 35)",
    "oklch(0.60 0.22 310)",
    "oklch(0.75 0.14 75)",
    "oklch(0.55 0.12 200)",
    "oklch(0.58 0.20 290)",
    "oklch(0.70 0.16 120)",
];

export default function ExpenseDonut() {
    const { transactions } = useTransactions();

    // Compute expense breakdown from actual transactions
    const expenseData = useMemo(() => {
        const map = new Map<string, number>();
        for (const tx of transactions) {
            if (tx.type === "expense") {
                map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
            }
        }
        return Array.from(map.entries())
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [transactions]);

    const total = expenseData.reduce((s, c) => s + c.value, 0);

    if (expenseData.length === 0) {
        return (
            <Card className="border-0 shadow-sm animate-fade-in stagger-4 opacity-0 card-hover">
                <CardHeader className="pb-2 px-5 pt-5">
                    <CardTitle className="text-[15px] font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                        Komposisi Pengeluaran
                    </CardTitle>
                </CardHeader>
                <CardContent className="pb-5 px-5">
                    <p className="text-sm text-muted-foreground text-center py-10">Belum ada data pengeluaran.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-0 shadow-sm animate-fade-in stagger-4 opacity-0 card-hover">
            <CardHeader className="pb-2 px-5 pt-5">
                <CardTitle className="text-[15px] font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Komposisi Pengeluaran
                </CardTitle>
            </CardHeader>
            <CardContent className="pb-5 px-5">
                <div className="flex flex-col items-center gap-5">
                    <div className="h-[180px] w-[180px] shrink-0 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={expenseData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={82}
                                    paddingAngle={4}
                                    dataKey="value"
                                    stroke="none"
                                    cornerRadius={4}
                                >
                                    {expenseData.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "oklch(0.995 0.002 270)",
                                        borderColor: "oklch(0.92 0.008 270)",
                                        borderRadius: "12px",
                                        fontSize: "12px",
                                        boxShadow: "0 8px 24px oklch(0 0 0 / 0.1)",
                                        padding: "8px 12px",
                                    }}
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    formatter={(value: any) => [formatRupiah(Number(value))]}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-[10px] text-muted-foreground">Total</p>
                            <p className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                                {formatRupiah(total)}
                            </p>
                        </div>
                    </div>
                    <div className="w-full space-y-2">
                        {expenseData.map((cat, i) => {
                            const pct = ((cat.value / total) * 100).toFixed(0);
                            return (
                                <div key={cat.name} className="flex items-center justify-between text-sm group">
                                    <div className="flex items-center gap-2.5">
                                        <div className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                                        <span className="text-muted-foreground group-hover:text-foreground transition-colors text-[13px]">{cat.name}</span>
                                    </div>
                                    <span className="font-semibold tabular-nums text-[13px]">{pct}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
