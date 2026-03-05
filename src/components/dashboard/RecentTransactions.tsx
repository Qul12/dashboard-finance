"use client";

import { ArrowUpRight, ArrowDownLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { transactions } from "@/lib/dummy-data";
import { formatRupiah, formatShortDate } from "@/lib/utils";

export default function RecentTransactions() {
    const recent = transactions.slice(0, 5);

    return (
        <Card className="border-0 shadow-sm animate-fade-in stagger-5 opacity-0">
            <CardHeader className="px-5 pt-5 pb-3 flex-row items-center justify-between">
                <CardTitle className="text-[15px] font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Transaksi Terakhir
                </CardTitle>
                <Link href="/transactions">
                    <Button variant="ghost" size="sm" className="text-xs h-7 gap-1 text-primary hover:text-primary">
                        Lihat Semua <ExternalLink className="h-3 w-3" />
                    </Button>
                </Link>
            </CardHeader>
            <CardContent className="px-5 pb-5">
                <div className="space-y-1">
                    {recent.map((tx) => {
                        const isIncome = tx.type === "income";
                        return (
                            <div
                                key={tx.id}
                                className="flex items-center gap-3.5 py-2.5 px-1 rounded-lg hover:bg-muted/50 transition-colors group cursor-default"
                            >
                                {/* Icon */}
                                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isIncome
                                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400"
                                        : "bg-rose-50 text-rose-500 dark:bg-rose-400/10 dark:text-rose-400"
                                    }`}>
                                    {isIncome ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownLeft className="h-4 w-4" />}
                                </div>

                                {/* Details */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">
                                        {tx.description}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground">
                                        {formatShortDate(tx.date)} · {tx.category}
                                    </p>
                                </div>

                                {/* Amount & Status */}
                                <div className="text-right shrink-0">
                                    <p className={`text-sm font-semibold tabular-nums ${isIncome ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"
                                        }`}>
                                        {isIncome ? "+" : "-"}{formatRupiah(tx.amount)}
                                    </p>
                                    <Badge
                                        variant={tx.status === "completed" ? "default" : "secondary"}
                                        className={`text-[10px] px-1.5 py-0 h-4 font-medium ${tx.status === "completed"
                                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-400 dark:border-emerald-800"
                                                : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-400/10 dark:text-amber-400 dark:border-amber-800"
                                            }`}
                                    >
                                        {tx.status === "completed" ? "Selesai" : "Pending"}
                                    </Badge>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
