"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    ArrowLeftRight,
    FileText,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Landmark,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/use-sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/transactions", label: "Transaksi", icon: ArrowLeftRight },
    { href: "/reports", label: "Laporan", icon: FileText },
    { href: "/settings", label: "Pengaturan", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { isCollapsed, toggleCollapse, isMobileOpen, closeMobile } =
        useSidebar();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    const sidebarContent = (
        <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-[72px] items-center gap-3 px-5 border-b border-sidebar-border/50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sidebar-primary to-sidebar-primary/70 text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/25">
                    <Landmark className="h-5 w-5" />
                </div>
                {!isCollapsed && (
                    <div className="animate-fade-in">
                        <h1 className="text-lg font-bold text-sidebar-foreground tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                            FinDash
                        </h1>
                        <p className="text-[10px] text-sidebar-muted leading-none -mt-0.5">
                            Finance Dashboard
                        </p>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-5 space-y-1.5">
                <p className={cn("text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted/70 px-3 mb-3", isCollapsed && "sr-only")}>
                    Menu
                </p>
                {navItems.map((item) => {
                    const active = isActive(item.href);
                    const linkContent = (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeMobile}
                            className={cn(
                                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                active
                                    ? "bg-gradient-to-r from-sidebar-primary to-sidebar-primary/80 text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/20"
                                    : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "h-[18px] w-[18px] shrink-0 transition-all duration-200",
                                    !active && "group-hover:scale-110 group-hover:text-sidebar-primary"
                                )}
                            />
                            {!isCollapsed && <span>{item.label}</span>}
                            {active && !isCollapsed && (
                                <div className="absolute right-2 h-1.5 w-1.5 rounded-full bg-sidebar-primary-foreground animate-scale-in" />
                            )}
                        </Link>
                    );

                    if (isCollapsed) {
                        return (
                            <Tooltip key={item.href} delayDuration={0}>
                                <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                                <TooltipContent side="right" sideOffset={12} className="font-medium">
                                    {item.label}
                                </TooltipContent>
                            </Tooltip>
                        );
                    }
                    return linkContent;
                })}
            </nav>

            {/* User section */}
            <div className="border-t border-sidebar-border/50 p-3">
                <div
                    className={cn(
                        "flex items-center gap-3 rounded-xl p-2.5 bg-sidebar-accent/50 backdrop-blur-sm",
                        isCollapsed && "justify-center bg-transparent"
                    )}
                >
                    <Avatar className="h-9 w-9 shrink-0 ring-2 ring-sidebar-primary/30">
                        <AvatarFallback className="text-xs font-bold bg-gradient-to-br from-sidebar-primary to-sidebar-primary/60 text-sidebar-primary-foreground">
                            MF
                        </AvatarFallback>
                    </Avatar>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0 animate-fade-in">
                            <p className="text-sm font-semibold text-sidebar-foreground truncate">
                                Fariqul Walid
                            </p>
                            <p className="text-[11px] text-sidebar-muted truncate">
                                Finance Manager
                            </p>
                        </div>
                    )}
                    {!isCollapsed && (
                        <Tooltip delayDuration={0}>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-sidebar-muted hover:text-red-400 hover:bg-red-400/10 shrink-0 rounded-lg"
                                >
                                    <LogOut className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">Logout</TooltipContent>
                        </Tooltip>
                    )}
                </div>
            </div>

            {/* Collapse toggle */}
            <div className="hidden lg:block border-t border-sidebar-border/50 p-2.5">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleCollapse}
                    className="w-full justify-center text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent h-8 rounded-lg"
                >
                    {isCollapsed ? (
                        <ChevronRight className="h-4 w-4" />
                    ) : (
                        <>
                            <ChevronLeft className="h-4 w-4 mr-2" />
                            <span className="text-xs">Collapse</span>
                        </>
                    )}
                </Button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside
                className={cn(
                    "hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border/50 z-30 transition-all duration-300 ease-in-out",
                    isCollapsed ? "w-[72px]" : "w-[260px]"
                )}
            >
                {sidebarContent}
            </aside>

            {/* Mobile overlay */}
            {isMobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
                    onClick={closeMobile}
                />
            )}

            {/* Mobile sidebar */}
            <aside
                className={cn(
                    "lg:hidden fixed left-0 top-0 h-screen w-[280px] bg-sidebar text-sidebar-foreground border-r border-sidebar-border/50 z-50 transition-transform duration-300 ease-in-out shadow-2xl",
                    isMobileOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {sidebarContent}
            </aside>
        </>
    );
}
