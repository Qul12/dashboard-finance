"use client";

import dynamic from "next/dynamic";
import { SidebarProvider, useSidebar } from "@/hooks/use-sidebar";
import { ThemeProvider } from "@/hooks/use-theme";
import { TransactionProvider } from "@/hooks/use-transactions";
import { PreviewProvider } from "@/hooks/use-preview";
import { SettingsProvider } from "@/hooks/use-settings";
import { NotificationProvider } from "@/hooks/use-notifications";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const Sidebar = dynamic(() => import("@/components/layout/Sidebar"), { ssr: false });
const Topbar = dynamic(() => import("@/components/layout/Topbar"), { ssr: false });

function MainContent({ children }: { children: React.ReactNode }) {
    const { isCollapsed } = useSidebar();

    return (
        <div
            className={cn(
                "min-h-screen transition-all duration-300",
                isCollapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"
            )}
        >
            <Topbar />
            <main className="p-4 lg:p-6">{children}</main>
        </div>
    );
}

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ThemeProvider>
            <PreviewProvider>
                <TransactionProvider>
                    <SettingsProvider>
                        <NotificationProvider>
                            <TooltipProvider delayDuration={0}>
                                <SidebarProvider>
                                    <Sidebar />
                                    <MainContent>{children}</MainContent>
                                </SidebarProvider>
                            </TooltipProvider>
                        </NotificationProvider>
                    </SettingsProvider>
                </TransactionProvider>
            </PreviewProvider>
        </ThemeProvider>
    );
}