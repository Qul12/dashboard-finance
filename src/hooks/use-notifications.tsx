"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

export interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: "info" | "warning" | "success" | "error";
}

interface NotificationStore {
    notifications: Notification[];
    unreadCount: number;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    addNotification: (n: Omit<Notification, "id" | "read">) => void;
    deleteNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationStore | null>(null);

const initialNotifications: Notification[] = [
    { id: "N-001", title: "Transaksi Baru", message: "Pembayaran Invoice #1042 sebesar Rp 85.000.000 telah diterima dari PT Maju Jaya.", time: "5 menit lalu", read: false, type: "success" },
    { id: "N-002", title: "Budget Hampir Habis", message: "Budget Gaji & HR telah terpakai 96%. Segera lakukan penyesuaian.", time: "1 jam lalu", read: false, type: "warning" },
    { id: "N-003", title: "Laporan Siap", message: "Laporan Laba Rugi Q1 2026 telah selesai di-generate dan siap diunduh.", time: "2 jam lalu", read: false, type: "info" },
    { id: "N-004", title: "Pembayaran Pending", message: "Sewa Kantor Maret 2026 (Rp 18.500.000) masih berstatus pending.", time: "3 jam lalu", read: true, type: "error" },
    { id: "N-005", title: "Anggota Baru", message: "Rina Wulandari telah menerima undangan dan bergabung ke tim.", time: "1 hari lalu", read: true, type: "info" },
];

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notifications, setNotifications] = useLocalStorage<Notification[]>("findash-notifications", initialNotifications);

    const unreadCount = notifications.filter((n) => !n.read).length;
    const markAsRead = (id: string) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    const markAllAsRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    const addNotification = (n: Omit<Notification, "id" | "read">) => {
        const id = `N-${String(notifications.length + 1).padStart(3, "0")}`;
        setNotifications((prev) => [{ ...n, id, read: false }, ...prev]);
    };
    const deleteNotification = (id: string) => setNotifications((prev) => prev.filter((n) => n.id !== id));

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead, markAllAsRead, addNotification, deleteNotification }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const ctx = useContext(NotificationContext);
    if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
    return ctx;
}
