"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Bell, Sun, Moon, Monitor, Search, Smartphone, Check, CheckCheck, Trash2, Info, AlertTriangle, CircleCheck, CircleX } from "lucide-react";
import { useSidebar } from "@/hooks/use-sidebar";
import { useTheme } from "@/hooks/use-theme";
import { usePreview } from "@/hooks/use-preview";
import { useNotifications, type Notification } from "@/hooks/use-notifications";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/transactions": "Transaksi",
    "/transactions/new": "Tambah Transaksi",
    "/reports": "Laporan",
    "/settings": "Pengaturan",
};

const notifIcon: Record<string, React.ReactNode> = {
    info: <Info className="h-4 w-4 text-blue-500" />,
    warning: <AlertTriangle className="h-4 w-4 text-amber-500" />,
    success: <CircleCheck className="h-4 w-4 text-emerald-500" />,
    error: <CircleX className="h-4 w-4 text-rose-500" />,
};

export default function Topbar() {
    const pathname = usePathname();
    const { toggleMobile } = useSidebar();
    const { theme, setTheme } = useTheme();
    const { previewMode, setPreviewMode } = usePreview();
    const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
    const [notifOpen, setNotifOpen] = useState(false);

    const pageTitle =
        Object.entries(pageTitles)
            .filter(([path]) => pathname.startsWith(path))
            .sort((a, b) => b[0].length - a[0].length)[0]?.[1] ?? "Dashboard";

    const segments = pathname.split("/").filter(Boolean);

    return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border/60 bg-background/70 backdrop-blur-xl px-4 lg:px-6">
            {/* Left */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9 rounded-xl" onClick={toggleMobile}>
                    <Menu className="h-5 w-5" />
                </Button>
                <div>
                    <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>{pageTitle}</h2>
                    <nav className="hidden sm:flex items-center text-xs text-muted-foreground -mt-0.5">
                        {segments.map((seg, i) => (
                            <span key={i} className="flex items-center">
                                {i > 0 && <span className="mx-1.5 text-border">›</span>}
                                <span className={i === segments.length - 1 ? "text-foreground/80 font-medium" : ""}>{seg.charAt(0).toUpperCase() + seg.slice(1)}</span>
                            </span>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-1.5">
                {/* Preview Toggle */}
                <div className="hidden md:flex items-center gap-0.5 bg-muted/50 rounded-lg p-0.5">
                    <Tooltip delayDuration={0}>
                        <TooltipTrigger asChild>
                            <Button variant={previewMode === "desktop" ? "default" : "ghost"} size="icon" className="h-7 w-7 rounded-md" onClick={() => setPreviewMode("desktop")}>
                                <Monitor className="h-3.5 w-3.5" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Desktop Preview</TooltipContent>
                    </Tooltip>
                    <Tooltip delayDuration={0}>
                        <TooltipTrigger asChild>
                            <Button variant={previewMode === "mobile" ? "default" : "ghost"} size="icon" className="h-7 w-7 rounded-md" onClick={() => setPreviewMode("mobile")}>
                                <Smartphone className="h-3.5 w-3.5" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Mobile Preview</TooltipContent>
                    </Tooltip>
                </div>

                {/* Search */}
                <div className="hidden md:flex items-center relative">
                    <Search className="absolute left-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <Input placeholder="Cari..." className="h-8 w-40 pl-8 text-xs rounded-lg bg-muted/50 border-transparent focus:border-primary/30 focus:w-56 transition-all duration-300" />
                </div>

                {/* Theme */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                            {theme === "dark" ? <Moon className="h-4 w-4" /> : theme === "light" ? <Sun className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuLabel className="text-xs">Tema</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setTheme("light")} className="rounded-lg"><Sun className="mr-2 h-4 w-4" /> Terang</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setTheme("dark")} className="rounded-lg"><Moon className="mr-2 h-4 w-4" /> Gelap</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setTheme("system")} className="rounded-lg"><Monitor className="mr-2 h-4 w-4" /> Sistem</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Notifications */}
                <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative h-8 w-8 rounded-lg">
                            <Bell className="h-4 w-4" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
                                    <span className="relative inline-flex items-center justify-center rounded-full h-4 w-4 bg-destructive text-[9px] font-bold text-white">{unreadCount}</span>
                                </span>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80 rounded-xl p-0">
                        <div className="flex items-center justify-between px-4 py-3 border-b">
                            <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>Notifikasi</span>
                            {unreadCount > 0 && (
                                <Button variant="ghost" size="sm" className="h-6 text-[10px] rounded-md gap-1 text-primary" onClick={markAllAsRead}>
                                    <CheckCheck className="h-3 w-3" /> Tandai semua dibaca
                                </Button>
                            )}
                        </div>
                        <div className="max-h-[340px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-6 text-center text-sm text-muted-foreground">Tidak ada notifikasi</div>
                            ) : (
                                notifications.map((n) => (
                                    <div
                                        key={n.id}
                                        className={`flex gap-3 px-4 py-3 hover:bg-muted/50 transition-colors cursor-pointer border-b border-border/30 last:border-0 ${!n.read ? "bg-primary/5" : ""}`}
                                        onClick={() => markAsRead(n.id)}
                                    >
                                        <div className="mt-0.5 shrink-0">{notifIcon[n.type]}</div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className={`text-xs font-semibold truncate ${!n.read ? "text-foreground" : "text-muted-foreground"}`}>{n.title}</p>
                                                {!n.read && <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />}
                                            </div>
                                            <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{n.message}</p>
                                            <p className="text-[10px] text-muted-foreground/60 mt-1">{n.time}</p>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 shrink-0 rounded text-muted-foreground/40 hover:text-destructive opacity-0 group-hover:opacity-100"
                                            onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}
                                        >
                                            <Trash2 className="h-3 w-3" />
                                        </Button>
                                    </div>
                                ))
                            )}
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* User */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full ml-1">
                            <Avatar className="h-7 w-7 ring-2 ring-primary/20">
                                <AvatarFallback className="text-[10px] font-bold bg-gradient-to-br from-primary to-primary/60 text-primary-foreground">MF</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52 rounded-xl">
                        <DropdownMenuLabel>
                            <p className="font-semibold">Fariqul Walid</p>
                            <p className="text-xs text-muted-foreground font-normal">fariqul@company.co.id</p>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="rounded-lg">Profil</DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg">Pengaturan</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive rounded-lg">Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
