"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, CalendarIcon, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { categoryItems } from "@/lib/dummy-data";
import { useTransactions } from "@/hooks/use-transactions";
import { useNotifications } from "@/hooks/use-notifications";
import { formatRupiah } from "@/lib/utils";


export default function NewTransactionPage() {
    const router = useRouter();
    const { addTransaction } = useTransactions();
    const { addNotification } = useNotifications();


    const [type, setType] = useState<"income" | "expense">("income");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [entity, setEntity] = useState("");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const filteredCategories = categoryItems.filter((c) => c.type === type);

    const validate = () => {
        const errs: Record<string, string> = {};
        if (!amount || Number(amount) <= 0) errs.amount = "Nominal harus lebih dari 0";
        if (!date) errs.date = "Tanggal wajib diisi";
        if (!category) errs.category = "Kategori wajib dipilih";
        if (!description.trim()) errs.description = "Deskripsi wajib diisi";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSave = () => {
        if (!validate()) return;

        setSaving(true);

        const categoryName = categoryItems.find((c) => c.id === category)?.name ?? category;

        setTimeout(() => {
            addTransaction({
                date,
                description: description.trim(),
                category: categoryName,
                type,
                amount: Number(amount),
                ...(type === "income" ? { client: entity } : { vendor: entity }),
                status: "completed",
            });

            // Add notification for the new transaction
            const isIncome = type === "income";
            addNotification({
                title: isIncome ? "Pemasukan Baru" : "Pengeluaran Baru",
                message: `${description.trim()} — ${formatRupiah(Number(amount))} (${categoryName})`,
                time: "Baru saja",
                type: isIncome ? "success" : "warning",
            });

            setSaving(false);
            setSaved(true);
            setTimeout(() => {
                router.push("/transactions");
            }, 800);

        }, 500);
    };

    const handleReset = () => {
        setAmount("");
        setDate(new Date().toISOString().slice(0, 10));
        setCategory("");
        setDescription("");
        setEntity("");
        setErrors({});
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            {/* Back button */}
            <Button
                variant="ghost"
                className="gap-2 text-muted-foreground"
                onClick={() => router.back()}
            >
                <ArrowLeft className="h-4 w-4" />
                Kembali
            </Button>

            <Card className="border-0 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                        Tambah Transaksi Baru
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Success message */}
                    {saved && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400 animate-scale-in">
                            <Check className="h-4 w-4" />
                            <span className="text-sm font-medium">Transaksi berhasil disimpan! Mengalihkan...</span>
                        </div>
                    )}

                    {/* Type toggle */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium">Tipe Transaksi</Label>
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant={type === "income" ? "default" : "outline"}
                                className={`flex-1 ${type === "income" ? "shadow-sm" : ""}`}
                                onClick={() => { setType("income"); setCategory(""); }}
                            >
                                Pemasukan
                            </Button>
                            <Button
                                type="button"
                                variant={type === "expense" ? "default" : "outline"}
                                className={`flex-1 ${type === "expense" ? "shadow-sm" : ""}`}
                                onClick={() => { setType("expense"); setCategory(""); }}
                            >
                                Pengeluaran
                            </Button>
                        </div>
                    </div>

                    <Separator />

                    {/* Amount */}
                    <div className="space-y-2">
                        <Label htmlFor="amount" className="text-sm font-medium">
                            Nominal (Rp) <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="amount"
                            type="number"
                            placeholder="0"
                            className={`text-lg font-semibold h-12 ${errors.amount ? "border-destructive" : ""}`}
                            value={amount}
                            onChange={(e) => { setAmount(e.target.value); setErrors((p) => ({ ...p, amount: "" })); }}
                        />
                        {errors.amount && <p className="text-xs text-destructive">{errors.amount}</p>}
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                        <Label htmlFor="date" className="text-sm font-medium">
                            Tanggal <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="date"
                                type="date"
                                className={`pl-9 ${errors.date ? "border-destructive" : ""}`}
                                value={date}
                                onChange={(e) => { setDate(e.target.value); setErrors((p) => ({ ...p, date: "" })); }}
                            />
                        </div>
                        {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium">
                            Kategori <span className="text-destructive">*</span>
                        </Label>
                        <Select value={category} onValueChange={(v) => { setCategory(v); setErrors((p) => ({ ...p, category: "" })); }}>
                            <SelectTrigger className={errors.category ? "border-destructive" : ""}>
                                <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                {filteredCategories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label htmlFor="description" className="text-sm font-medium">
                            Deskripsi <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                            id="description"
                            placeholder="Tulis deskripsi transaksi..."
                            rows={3}
                            className={errors.description ? "border-destructive" : ""}
                            value={description}
                            onChange={(e) => { setDescription(e.target.value); setErrors((p) => ({ ...p, description: "" })); }}
                        />
                        {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
                    </div>

                    {/* Client/Vendor */}
                    <div className="space-y-2">
                        <Label htmlFor="entity" className="text-sm font-medium">
                            {type === "income" ? "Klien" : "Vendor"}
                        </Label>
                        <Input
                            id="entity"
                            placeholder={
                                type === "income"
                                    ? "Nama klien atau perusahaan"
                                    : "Nama vendor atau supplier"
                            }
                            value={entity}
                            onChange={(e) => setEntity(e.target.value)}
                        />
                    </div>

                    {/* File upload */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium">Lampiran</Label>
                        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-pointer">
                            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">
                                Klik atau drag & drop file di sini
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                PDF, JPG, PNG (maks 5MB)
                            </p>
                        </div>
                    </div>

                    <Separator />

                    {/* Actions */}
                    <div className="flex gap-3 justify-end">
                        <Button variant="outline" onClick={handleReset} disabled={saving || saved}>
                            Reset
                        </Button>
                        <Button variant="outline" onClick={() => router.back()} disabled={saving || saved}>
                            Batal
                        </Button>
                        <Button
                            className="shadow-md shadow-primary/20 min-w-[120px]"
                            onClick={handleSave}
                            disabled={saving || saved}
                        >
                            {saving ? (
                                <span className="flex items-center gap-2">
                                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                    Menyimpan...
                                </span>
                            ) : saved ? (
                                <span className="flex items-center gap-2">
                                    <Check className="h-4 w-4" /> Tersimpan
                                </span>
                            ) : (
                                "Simpan"
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
