"use client";

import {
    Wallet,
    TrendingUp,
    TrendingDown,
    BarChart3,
    type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah, getPercentageChange } from "@/lib/utils";
import { type KpiData } from "@/lib/dummy-data";

const iconMap: Record<string, LucideIcon> = {
    wallet: Wallet,
    "trending-up": TrendingUp,
    "trending-down": TrendingDown,
    "bar-chart": BarChart3,
};

const gradientMap: Record<string, string> = {
    wallet: "from-blue-500 to-indigo-600",
    "trending-up": "from-emerald-500 to-teal-600",
    "trending-down": "from-rose-500 to-pink-600",
    "bar-chart": "from-violet-500 to-purple-600",
};

interface KpiCardProps {
    data: KpiData;
    index: number;
}

export default function KpiCard({ data, index }: KpiCardProps) {
    const Icon = iconMap[data.icon] ?? BarChart3;
    const gradient = gradientMap[data.icon] ?? gradientMap["bar-chart"];
    const change = getPercentageChange(data.value, data.previousValue);
    const isPositive = change >= 0;
    const isGood = data.icon === "trending-down" ? !isPositive : isPositive;

    return (
        <Card
            className={`animate-fade-in stagger-${index + 1} opacity-0 border-0 shadow-sm card-hover overflow-hidden relative`}
        >
            {/* Subtle gradient accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${gradient} opacity-80`} />

            <CardContent className="p-5 pt-6">
                <div className="flex items-start justify-between">
                    <div className="space-y-1.5">
                        <p className="text-[13px] text-muted-foreground font-medium">
                            {data.title}
                        </p>
                        <p className="text-[22px] font-bold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                            {formatRupiah(data.value)}
                        </p>
                    </div>
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
                        style={{ boxShadow: `0 4px 14px oklch(0 0 0 / 0.15)` }}
                    >
                        <Icon className="h-[18px] w-[18px]" />
                    </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                    <div className={`inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md ${isGood ? "text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-400/10" : "text-rose-700 bg-rose-50 dark:text-rose-400 dark:bg-rose-400/10"
                        }`}>
                        {isPositive ? "↑" : "↓"}
                        {Math.abs(change).toFixed(1)}%
                    </div>
                    <span className="text-[11px] text-muted-foreground">vs bulan lalu</span>
                </div>
            </CardContent>
        </Card>
    );
}
