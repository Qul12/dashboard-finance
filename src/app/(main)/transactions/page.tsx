"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Search, Plus, ArrowUpRight, ArrowDownLeft, Filter,
    ChevronLeft, ChevronRight, Trash2, Edit2, X, Check,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
    Tooltip, TooltipContent, TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTransactions } from "@/hooks/use-transactions";
import { useNotifications } from "@/hooks/use-notifications";
import { usePreview } from "@/hooks/use-preview";

import { categoryItems, type Transaction } from "@/lib/dummy-data";
import { formatRupiah, formatShortDate } from "@/lib/utils";

const PAGE_SIZE = 8;

export default function TransactionsPage() {
    const { transactions, editTransaction, deleteTransaction } = useTransactions();
    const { addNotification } = useNotifications();
    const { previewMode } = usePreview();

    const isMobile = previewMode === "mobile";

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [page, setPage] = useState(1);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    // Edit modal state
    const [editingTx, setEditingTx] = useState<Transaction | null>(null);
    const [editAmount, setEditAmount] = useState("");
    const [editDesc, setEditDesc] = useState("");
    const [editCategory, setEditCategory] = useState("");
    const [editType, setEditType] = useState<"income" | "expense">("income");
    const [editDate, setEditDate] = useState("");
    const [editStatus, setEditStatus] = useState<"completed" | "pending" | "cancelled">("completed");
    const [editSaved, setEditSaved] = useState(false);

    const filtered = transactions.filter((tx) => {
        if (typeFilter !== "all" && tx.type !== typeFilter) return false;
        if (search && !tx.description.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleDelete = (id: string) => {
        const tx = transactions.find((t) => t.id === id);
        setDeletingId(id);
        setTimeout(() => {
            deleteTransaction(id);
            if (tx) {
                addNotification({
                    title: "Transaksi Dihapus",
                    message: `${tx.description} — ${formatRupiah(tx.amount)} telah dihapus.`,
                    time: "Baru saja",
                    type: "error",
                });
            }
            setDeletingId(null);
            const newTotal = Math.max(1, Math.ceil((filtered.length - 1) / PAGE_SIZE));
            if (page > newTotal) setPage(newTotal);
        }, 300);
    };


    const openEdit = (tx: Transaction) => {
        setEditingTx(tx);
        setEditAmount(String(tx.amount));
        setEditDesc(tx.description);
        setEditCategory(tx.category);
        setEditType(tx.type);
        setEditDate(tx.date);
        setEditStatus(tx.status);
        setEditSaved(false);
    };

    const handleSaveEdit = () => {
        if (!editingTx) return;
        editTransaction(editingTx.id, {
            amount: Number(editAmount),
            description: editDesc,
            category: editCategory,
            type: editType,
            date: editDate,
            status: editStatus,
        });
        addNotification({
            title: "Transaksi Diperbarui",
            message: `${editDesc} — ${formatRupiah(Number(editAmount))} telah diperbarui.`,
            time: "Baru saja",
            type: "info",
        });
        setEditSaved(true);
        setTimeout(() => {
            setEditingTx(null);
            setEditSaved(false);
        }, 600);
    };


    const filteredEditCategories = categoryItems.filter((c) => c.type === editType);

    return (
        <div className={`space-y-5 mx-auto animate-fade-in ${isMobile ? "max-w-sm" : "max-w-[1400px]"}`}>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-sm text-muted-foreground">{filtered.length} transaksi ditemukan</p>
                <Link href="/transactions/new">
                    <Button className="gap-2 rounded-xl shadow-md shadow-primary/15 h-9">
                        <Plus className="h-4 w-4" /> Tambah Transaksi
                    </Button>
                </Link>
            </div>

            {/* Filters */}
            <Card className="border-0 shadow-sm">
                <CardContent className={`p-4 flex gap-3 ${isMobile ? "flex-col" : "flex-col sm:flex-row"}`}>
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Cari transaksi..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-9 h-9 rounded-lg bg-muted/40 border-transparent focus:border-primary/30" />
                    </div>
                    <Select value={typeFilter} onValueChange={(v) => { setTypeFilter(v); setPage(1); }}>
                        <SelectTrigger className="w-full sm:w-[160px] h-9 rounded-lg">
                            <Filter className="h-3.5 w-3.5 mr-1.5" /><SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                            <SelectItem value="all">Semua Tipe</SelectItem>
                            <SelectItem value="income">Pemasukan</SelectItem>
                            <SelectItem value="expense">Pengeluaran</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {/* Table */}
            <Card className="border-0 shadow-sm overflow-hidden">
                {isMobile ? (
                    /* Mobile card list */
                    <CardContent className="p-3 space-y-2">
                        {paged.length === 0 ? (
                            <p className="text-center py-12 text-muted-foreground text-sm">Tidak ada transaksi ditemukan.</p>
                        ) : (
                            paged.map((tx) => {
                                const isIncome = tx.type === "income";
                                const isDeleting = deletingId === tx.id;
                                return (
                                    <div key={tx.id} className={`flex items-center gap-3 p-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-all duration-300 ${isDeleting ? "opacity-0 scale-95" : ""}`}>
                                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isIncome ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400" : "bg-rose-50 text-rose-500 dark:bg-rose-400/10 dark:text-rose-400"}`}>
                                            {isIncome ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownLeft className="h-4 w-4" />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{tx.description}</p>
                                            <p className="text-[11px] text-muted-foreground">{formatShortDate(tx.date)} · {tx.category}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className={`text-sm font-semibold tabular-nums ${isIncome ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
                                                {isIncome ? "+" : "-"}{formatRupiah(tx.amount)}
                                            </p>
                                            <div className="flex gap-1 mt-1 justify-end">
                                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded" onClick={() => openEdit(tx)}>
                                                    <Edit2 className="h-3 w-3" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded text-destructive" onClick={() => handleDelete(tx.id)}>
                                                    <Trash2 className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </CardContent>
                ) : (
                    /* Desktop table */
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/30 hover:bg-muted/30">
                                <TableHead className="text-xs">Tanggal</TableHead>
                                <TableHead className="text-xs">Deskripsi</TableHead>
                                <TableHead className="text-xs">Kategori</TableHead>
                                <TableHead className="text-xs">Tipe</TableHead>
                                <TableHead className="text-xs text-right">Nominal</TableHead>
                                <TableHead className="text-xs text-center">Status</TableHead>
                                <TableHead className="text-xs text-center w-20">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paged.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">Tidak ada transaksi ditemukan.</TableCell>
                                </TableRow>
                            ) : (
                                paged.map((tx) => {
                                    const isIncome = tx.type === "income";
                                    const isDeleting = deletingId === tx.id;
                                    return (
                                        <TableRow key={tx.id} className={`group cursor-default transition-all duration-300 ${isDeleting ? "opacity-0 scale-95" : ""}`}>
                                            <TableCell className="text-[13px] text-muted-foreground">{formatShortDate(tx.date)}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2.5">
                                                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${isIncome ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400" : "bg-rose-50 text-rose-500 dark:bg-rose-400/10 dark:text-rose-400"}`}>
                                                        {isIncome ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownLeft className="h-3.5 w-3.5" />}
                                                    </div>
                                                    <span className="text-[13px] font-medium truncate max-w-[220px]">{tx.description}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-[13px] text-muted-foreground">{tx.category}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className={`text-[10px] font-medium rounded-md px-1.5 py-0 h-5 ${isIncome ? "border-emerald-200 text-emerald-700 bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:bg-emerald-400/10" : "border-rose-200 text-rose-600 bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:bg-rose-400/10"}`}>
                                                    {isIncome ? "Pemasukan" : "Pengeluaran"}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className={`text-right text-[13px] font-semibold tabular-nums ${isIncome ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
                                                {isIncome ? "+" : "-"}{formatRupiah(tx.amount)}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <Badge className={`text-[10px] px-1.5 py-0 h-5 font-medium rounded-md ${tx.status === "completed" ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-400 dark:border-emerald-800" : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-400/10 dark:text-amber-400 dark:border-amber-800"}`}>
                                                    {tx.status === "completed" ? "Selesai" : "Pending"}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <div className="flex gap-0.5 justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Tooltip delayDuration={0}>
                                                        <TooltipTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10" onClick={() => openEdit(tx)}>
                                                                <Edit2 className="h-3.5 w-3.5" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>Edit</TooltipContent>
                                                    </Tooltip>
                                                    <Tooltip delayDuration={0}>
                                                        <TooltipTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(tx.id)}>
                                                                <Trash2 className="h-3.5 w-3.5" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>Hapus</TooltipContent>
                                                    </Tooltip>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                )}
            </Card>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} dari {filtered.length}</p>
                    <div className="flex items-center gap-1.5">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setPage(page - 1)} disabled={page === 1}><ChevronLeft className="h-4 w-4" /></Button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <Button key={i} variant={page === i + 1 ? "default" : "ghost"} size="icon" className={`h-8 w-8 rounded-lg text-xs ${page === i + 1 ? "shadow-sm" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</Button>
                        ))}
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setPage(page + 1)} disabled={page === totalPages}><ChevronRight className="h-4 w-4" /></Button>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {editingTx && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setEditingTx(null)} />
                    <div className="relative bg-card border rounded-2xl shadow-2xl w-full max-w-lg animate-scale-in overflow-hidden">
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-muted/30">
                            <div className="flex items-center gap-2">
                                <Edit2 className="h-4 w-4 text-primary" />
                                <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>Edit Transaksi</span>
                            </div>
                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={() => setEditingTx(null)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                        <div className="p-5 space-y-4">
                            {editSaved && (
                                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400 animate-scale-in text-sm font-medium">
                                    <Check className="h-4 w-4" /> Perubahan disimpan!
                                </div>
                            )}
                            {/* Type */}
                            <div className="space-y-1.5">
                                <Label className="text-xs font-medium">Tipe</Label>
                                <div className="flex gap-2">
                                    <Button type="button" variant={editType === "income" ? "default" : "outline"} className="flex-1 h-8 text-xs" onClick={() => setEditType("income")}>Pemasukan</Button>
                                    <Button type="button" variant={editType === "expense" ? "default" : "outline"} className="flex-1 h-8 text-xs" onClick={() => setEditType("expense")}>Pengeluaran</Button>
                                </div>
                            </div>
                            {/* Description */}
                            <div className="space-y-1.5">
                                <Label className="text-xs font-medium">Deskripsi</Label>
                                <Input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="h-9 rounded-lg" />
                            </div>
                            {/* Amount + Date */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">Nominal (Rp)</Label>
                                    <Input type="number" value={editAmount} onChange={(e) => setEditAmount(e.target.value)} className="h-9 rounded-lg" />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">Tanggal</Label>
                                    <Input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} className="h-9 rounded-lg" />
                                </div>
                            </div>
                            {/* Category + Status */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">Kategori</Label>
                                    <Select value={editCategory} onValueChange={setEditCategory}>
                                        <SelectTrigger className="h-9 rounded-lg"><SelectValue /></SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            {filteredEditCategories.map((c) => (
                                                <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">Status</Label>
                                    <Select value={editStatus} onValueChange={(v) => setEditStatus(v as "completed" | "pending" | "cancelled")}>
                                        <SelectTrigger className="h-9 rounded-lg"><SelectValue /></SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="completed">Selesai</SelectItem>
                                            <SelectItem value="pending">Pending</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            {/* Actions */}
                            <div className="flex gap-2 justify-end pt-2">
                                <Button variant="outline" className="h-9 rounded-lg text-xs" onClick={() => setEditingTx(null)}>Batal</Button>
                                <Button className="h-9 rounded-lg text-xs shadow-md shadow-primary/20 min-w-[100px]" onClick={handleSaveEdit} disabled={editSaved}>
                                    {editSaved ? <><Check className="h-3.5 w-3.5 mr-1" /> Tersimpan</> : "Simpan"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
