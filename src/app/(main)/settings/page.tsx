"use client";

import { useState } from "react";
import {
    Settings, Tag, Users, Plug, Save, Plus, Trash2, Edit2, X, Check,
    Building2, CreditCard, Globe, UserPlus, Power, PowerOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSettings } from "@/hooks/use-settings";
import { usePreview } from "@/hooks/use-preview";
import { useTransactions } from "@/hooks/use-transactions";
import { formatRupiah } from "@/lib/utils";
import { roleLabels } from "@/lib/dummy-data";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("general");
    const { previewMode } = usePreview();
    const isMobile = previewMode === "mobile";
    const settings = useSettings();
    const { kpiData } = useTransactions();

    // Company form state
    const [compName, setCompName] = useState(settings.company.name);
    const [compIndustry, setCompIndustry] = useState(settings.company.industry);
    const [compCurrency, setCompCurrency] = useState(settings.company.currency);
    const [companySaved, setCompanySaved] = useState(false);

    // Category form
    const [newCatName, setNewCatName] = useState("");
    const [newCatType, setNewCatType] = useState<"income" | "expense">("income");
    const [editCatId, setEditCatId] = useState<string | null>(null);
    const [editCatName, setEditCatName] = useState("");

    // Team invite
    const [inviteName, setInviteName] = useState("");
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState<"finance_manager" | "employee">("employee");
    const [editMemberId, setEditMemberId] = useState<string | null>(null);
    const [editMemberRole, setEditMemberRole] = useState("");

    const handleSaveCompany = () => {
        settings.updateCompany({ name: compName, industry: compIndustry, currency: compCurrency });
        setCompanySaved(true);
        setTimeout(() => setCompanySaved(false), 2000);
    };

    const handleAddCategory = () => {
        if (!newCatName.trim()) return;
        const colors = ["#3b82f6", "#06b6d4", "#8b5cf6", "#10b981", "#ef4444", "#f97316", "#ec4899", "#6366f1", "#eab308", "#64748b"];
        settings.addCategory({
            name: newCatName.trim(),
            type: newCatType,
            count: 0,
            color: colors[settings.categories.length % colors.length],
        });
        setNewCatName("");
    };

    const handleSaveCatEdit = (id: string) => {
        settings.editCategory(id, { name: editCatName });
        setEditCatId(null);
    };

    const handleInvite = () => {
        if (!inviteName.trim() || !inviteEmail.trim()) return;
        settings.addTeamMember({
            name: inviteName.trim(),
            email: inviteEmail.trim(),
            role: inviteRole,
            avatar: inviteName.trim().split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2),
            status: "invited",
        });
        setInviteName("");
        setInviteEmail("");
    };

    return (
        <div className={`space-y-5 mx-auto animate-fade-in ${isMobile ? "max-w-sm" : "max-w-[900px]"}`}>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="bg-muted/40 rounded-xl p-1 h-10 flex-wrap">
                    <TabsTrigger value="general" className="gap-1.5 rounded-lg text-xs font-medium data-[state=active]:shadow-sm">
                        <Settings className="h-3.5 w-3.5" /> Umum
                    </TabsTrigger>
                    <TabsTrigger value="categories" className="gap-1.5 rounded-lg text-xs font-medium data-[state=active]:shadow-sm">
                        <Tag className="h-3.5 w-3.5" /> Kategori
                    </TabsTrigger>
                    <TabsTrigger value="team" className="gap-1.5 rounded-lg text-xs font-medium data-[state=active]:shadow-sm">
                        <Users className="h-3.5 w-3.5" /> Tim
                    </TabsTrigger>
                    <TabsTrigger value="integrations" className="gap-1.5 rounded-lg text-xs font-medium data-[state=active]:shadow-sm">
                        <Plug className="h-3.5 w-3.5" /> Integrasi
                    </TabsTrigger>
                </TabsList>

                {/* ── TAB: Umum ──────────────────────────────────── */}
                <TabsContent value="general" className="space-y-4 mt-4">
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                                <Building2 className="h-4 w-4 text-primary" /> Profil Perusahaan
                            </CardTitle>
                            <CardDescription className="text-xs">Informasi dasar perusahaan Anda</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 mb-2">
                                <Avatar className="h-16 w-16 ring-2 ring-primary/20">
                                    <AvatarFallback className="text-lg font-bold bg-gradient-to-br from-primary to-primary/60 text-primary-foreground">
                                        {compName.split(" ").map(w => w[0]).join("").slice(0, 2)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-sm">{compName}</p>
                                    <p className="text-xs text-muted-foreground">Super Admin</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="space-y-1.5">
                                <Label className="text-xs font-medium">Nama Perusahaan</Label>
                                <Input value={compName} onChange={(e) => setCompName(e.target.value)} className="h-9 rounded-lg" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">Industri</Label>
                                    <Select value={compIndustry} onValueChange={setCompIndustry}>
                                        <SelectTrigger className="h-9 rounded-lg"><SelectValue /></SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="tech">Teknologi</SelectItem>
                                            <SelectItem value="retail">Retail</SelectItem>
                                            <SelectItem value="services">Jasa</SelectItem>
                                            <SelectItem value="manufacturing">Manufaktur</SelectItem>
                                            <SelectItem value="other">Lainnya</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">Mata Uang</Label>
                                    <Select value={compCurrency} onValueChange={setCompCurrency}>
                                        <SelectTrigger className="h-9 rounded-lg"><SelectValue /></SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="idr">IDR (Rupiah)</SelectItem>
                                            <SelectItem value="usd">USD (Dollar)</SelectItem>
                                            <SelectItem value="sgd">SGD (S. Dollar)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex justify-end pt-2">
                                <Button className="gap-2 rounded-xl shadow-md shadow-primary/20 h-9" onClick={handleSaveCompany} disabled={companySaved}>
                                    {companySaved ? <><Check className="h-3.5 w-3.5" /> Tersimpan</> : <><Save className="h-3.5 w-3.5" /> Simpan</>}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Budget Overview — Dynamic */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                                <CreditCard className="h-4 w-4 text-primary" /> Posisi Keuangan
                            </CardTitle>
                            <CardDescription className="text-xs">Ringkasan keuangan bulan ini berdasarkan data transaksi</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    { label: "Total Pemasukan", current: kpiData.pemasukanBulanIni, prev: kpiData.prevPemasukan, color: "bg-emerald-500" },
                                    { label: "Total Pengeluaran", current: kpiData.pengeluaranBulanIni, prev: kpiData.prevPengeluaran, color: "bg-rose-500" },
                                    { label: "Laba Bersih", current: kpiData.labaBersih, prev: kpiData.prevLaba, color: "bg-blue-500" },
                                ].map((item) => {
                                    const pct = item.prev > 0 ? Math.round((item.current / item.prev) * 100) : 0;
                                    const change = item.prev > 0 ? (((item.current - item.prev) / item.prev) * 100).toFixed(1) : "0";
                                    const isUp = item.current >= item.prev;
                                    return (
                                        <div key={item.label} className="space-y-1.5">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-medium">{item.label}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold tabular-nums">{formatRupiah(item.current)}</span>
                                                    <Badge variant="outline" className={`text-[9px] px-1.5 h-4 rounded-full ${isUp ? "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-400/10" : "text-rose-600 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-400/10"}`}>
                                                        {isUp ? "+" : ""}{change}%
                                                    </Badge>
                                                </div>
                                            </div>
                                            <Progress value={Math.min(pct, 100)} className="h-1.5" />
                                            <p className="text-[10px] text-muted-foreground">vs bulan lalu: {formatRupiah(item.prev)}</p>
                                        </div>
                                    );
                                })}
                                <Separator className="my-2" />
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium">Total Saldo</span>
                                    <span className="text-sm font-bold text-primary tabular-nums">{formatRupiah(kpiData.totalSaldo)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ── TAB: Kategori ──────────────────────────────── */}
                <TabsContent value="categories" className="space-y-4 mt-4">
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base" style={{ fontFamily: 'var(--font-heading)' }}>Tambah Kategori</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2">
                                <Input placeholder="Nama kategori..." value={newCatName} onChange={(e) => setNewCatName(e.target.value)} className="h-9 rounded-lg flex-1" />
                                <Select value={newCatType} onValueChange={(v) => setNewCatType(v as "income" | "expense")}>
                                    <SelectTrigger className="w-36 h-9 rounded-lg"><SelectValue /></SelectTrigger>
                                    <SelectContent className="rounded-xl">
                                        <SelectItem value="income">Pemasukan</SelectItem>
                                        <SelectItem value="expense">Pengeluaran</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Button className="h-9 gap-1.5 rounded-lg" onClick={handleAddCategory} disabled={!newCatName.trim()}>
                                    <Plus className="h-3.5 w-3.5" /> Tambah
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid gap-2">
                        {settings.categories.map((cat) => (
                            <Card key={cat.id} className="border-0 shadow-sm group hover:shadow-md transition-shadow">
                                <CardContent className="p-3 flex items-center gap-3">
                                    <div className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                                    {editCatId === cat.id ? (
                                        <div className="flex-1 flex gap-2">
                                            <Input value={editCatName} onChange={(e) => setEditCatName(e.target.value)} className="h-8 rounded-lg flex-1 text-sm" autoFocus />
                                            <Button size="sm" className="h-8 gap-1 rounded-lg" onClick={() => handleSaveCatEdit(cat.id)}>
                                                <Check className="h-3 w-3" /> Simpan
                                            </Button>
                                            <Button variant="ghost" size="sm" className="h-8 rounded-lg" onClick={() => setEditCatId(null)}>
                                                <X className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate">{cat.name}</p>
                                                <p className="text-[10px] text-muted-foreground">{cat.count} transaksi</p>
                                            </div>
                                            <Badge variant="outline" className={`text-[10px] px-1.5 h-5 rounded-md ${cat.type === "income" ? "border-emerald-200 text-emerald-700 bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:bg-emerald-400/10" : "border-rose-200 text-rose-600 bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:bg-rose-400/10"}`}>
                                                {cat.type === "income" ? "Pemasukan" : "Pengeluaran"}
                                            </Badge>
                                            <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-muted-foreground hover:text-primary" onClick={() => { setEditCatId(cat.id); setEditCatName(cat.name); }}>
                                                    <Edit2 className="h-3.5 w-3.5" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-muted-foreground hover:text-destructive" onClick={() => settings.deleteCategory(cat.id)}>
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* ── TAB: Tim ──────────────────────────────── */}
                <TabsContent value="team" className="space-y-4 mt-4">
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                                <UserPlus className="h-4 w-4 text-primary" /> Undang Anggota
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <Input placeholder="Nama lengkap" value={inviteName} onChange={(e) => setInviteName(e.target.value)} className="h-9 rounded-lg" />
                                    <Input placeholder="Email" type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} className="h-9 rounded-lg" />
                                </div>
                                <div className="flex gap-2">
                                    <Select value={inviteRole} onValueChange={(v) => setInviteRole(v as "finance_manager" | "employee")}>
                                        <SelectTrigger className="flex-1 h-9 rounded-lg"><SelectValue /></SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="finance_manager">Finance Manager</SelectItem>
                                            <SelectItem value="employee">Employee</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <Button className="h-9 gap-1.5 rounded-lg shadow-md shadow-primary/20" onClick={handleInvite} disabled={!inviteName.trim() || !inviteEmail.trim()}>
                                        <UserPlus className="h-3.5 w-3.5" /> Undang
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-2">
                        {settings.team.map((member) => (
                            <Card key={member.id} className="border-0 shadow-sm group hover:shadow-md transition-shadow">
                                <CardContent className="p-3 flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        <AvatarFallback className="text-xs font-bold bg-gradient-to-br from-primary/80 to-primary/40 text-primary-foreground">
                                            {member.avatar}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{member.name}</p>
                                        <p className="text-[11px] text-muted-foreground">{member.email}</p>
                                    </div>
                                    {editMemberId === member.id ? (
                                        <div className="flex gap-1.5 items-center">
                                            <Select value={editMemberRole} onValueChange={setEditMemberRole}>
                                                <SelectTrigger className="h-7 w-36 rounded-lg text-xs"><SelectValue /></SelectTrigger>
                                                <SelectContent className="rounded-xl">
                                                    <SelectItem value="super_admin">Super Admin</SelectItem>
                                                    <SelectItem value="finance_manager">Finance Manager</SelectItem>
                                                    <SelectItem value="employee">Employee</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <Button size="sm" className="h-7 rounded-lg text-xs gap-1" onClick={() => { settings.editTeamMember(member.id, { role: editMemberRole as TeamMember["role"] }); setEditMemberId(null); }}>
                                                <Check className="h-3 w-3" />
                                            </Button>
                                            <Button variant="ghost" size="sm" className="h-7 rounded-lg" onClick={() => setEditMemberId(null)}>
                                                <X className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    ) : (
                                        <>
                                            <Badge variant="outline" className="text-[10px] h-5 rounded-md px-1.5">
                                                {roleLabels[member.role] ?? member.role}
                                            </Badge>
                                            <Badge variant="outline" className={`text-[10px] h-5 rounded-md px-1.5 ${member.status === "active" ? "border-emerald-200 text-emerald-700 bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:bg-emerald-400/10" : "border-amber-200 text-amber-700 bg-amber-50 dark:border-amber-800 dark:text-amber-400 dark:bg-amber-400/10"}`}>
                                                {member.status === "active" ? "Aktif" : "Diundang"}
                                            </Badge>
                                            <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-muted-foreground hover:text-primary" onClick={() => { setEditMemberId(member.id); setEditMemberRole(member.role); }}>
                                                    <Edit2 className="h-3.5 w-3.5" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg text-muted-foreground hover:text-destructive" onClick={() => settings.removeTeamMember(member.id)}>
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* ── TAB: Integrasi ──────────────────────────────── */}
                <TabsContent value="integrations" className="space-y-4 mt-4">
                    <p className="text-sm text-muted-foreground">Hubungkan akun bank dan layanan pihak ketiga Anda untuk sinkronisasi otomatis.</p>
                    <div className="grid gap-3">
                        {settings.integrations.map((ig) => (
                            <Card key={ig.name} className="border-0 shadow-sm group hover:shadow-md transition-shadow">
                                <CardContent className="p-4 flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${ig.connected ? "bg-emerald-50 dark:bg-emerald-400/10" : "bg-muted"}`}>
                                        <Globe className={`h-5 w-5 ${ig.connected ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold">{ig.name}</p>
                                        <p className="text-[11px] text-muted-foreground">{ig.desc}</p>
                                    </div>
                                    <Button
                                        variant={ig.connected ? "outline" : "default"}
                                        size="sm"
                                        className={`h-8 rounded-lg text-xs gap-1.5 min-w-[110px] ${ig.connected ? "border-emerald-200 text-emerald-700 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:border-emerald-800 dark:text-emerald-400" : "shadow-md shadow-primary/20"}`}
                                        onClick={() => settings.toggleIntegration(ig.name)}
                                    >
                                        {ig.connected ? <><PowerOff className="h-3.5 w-3.5" /> Disconnect</> : <><Power className="h-3.5 w-3.5" /> Connect</>}
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}

// Type helper — need this at module scope for inline usage
type TeamMember = { role: "super_admin" | "finance_manager" | "employee" };
