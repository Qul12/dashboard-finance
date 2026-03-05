"use client";

import { createContext, useContext, type ReactNode } from "react";
import {
    teamMembers as initialTeam,
    categoryItems as initialCategories,
    budgetData as initialBudgets,
    type TeamMember,
    type CategoryItem,
} from "@/lib/dummy-data";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface CompanyInfo {
    name: string;
    industry: string;
    currency: string;
}

interface Integration {
    name: string;
    desc: string;
    connected: boolean;
}

interface SettingsStore {
    company: CompanyInfo;
    updateCompany: (info: Partial<CompanyInfo>) => void;
    categories: CategoryItem[];
    addCategory: (cat: Omit<CategoryItem, "id">) => void;
    editCategory: (id: string, updates: Partial<CategoryItem>) => void;
    deleteCategory: (id: string) => void;
    budgets: { category: string; budget: number; spent: number }[];
    updateBudget: (category: string, budget: number) => void;
    team: TeamMember[];
    addTeamMember: (member: Omit<TeamMember, "id">) => void;
    editTeamMember: (id: string, updates: Partial<TeamMember>) => void;
    removeTeamMember: (id: string) => void;
    integrations: Integration[];
    toggleIntegration: (name: string) => void;
    saved: boolean;
    setSaved: (v: boolean) => void;
}

const SettingsContext = createContext<SettingsStore | null>(null);

const initialIntegrations: Integration[] = [
    { name: "Bank BCA", desc: "Sinkronisasi mutasi rekening", connected: false },
    { name: "Bank Mandiri", desc: "Sinkronisasi mutasi rekening", connected: false },
    { name: "Xendit", desc: "Payment gateway integration", connected: false },
    { name: "Jurnal.id", desc: "Sinkronisasi data akuntansi", connected: false },
];

export function SettingsProvider({ children }: { children: ReactNode }) {
    const [company, setCompany] = useLocalStorage<CompanyInfo>("findash-company", {
        name: "PT Maju Digital Indonesia",
        industry: "tech",
        currency: "idr",
    });
    const [categories, setCategories] = useLocalStorage<CategoryItem[]>("findash-categories", initialCategories);
    const [budgets, setBudgets] = useLocalStorage("findash-budgets", initialBudgets);
    const [team, setTeam] = useLocalStorage<TeamMember[]>("findash-team", initialTeam);
    const [integrations, setIntegrations] = useLocalStorage<Integration[]>("findash-integrations", initialIntegrations);
    const [saved, setSaved] = useLocalStorage("findash-saved", false);

    const updateCompany = (info: Partial<CompanyInfo>) => setCompany((prev) => ({ ...prev, ...info }));

    const addCategory = (cat: Omit<CategoryItem, "id">) => {
        const id = `CAT-${String(categories.length + 1).padStart(3, "0")}`;
        setCategories((prev) => [...prev, { ...cat, id }]);
    };
    const editCategory = (id: string, updates: Partial<CategoryItem>) => setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    const deleteCategory = (id: string) => setCategories((prev) => prev.filter((c) => c.id !== id));

    const updateBudget = (category: string, budget: number) => setBudgets((prev) => prev.map((b) => (b.category === category ? { ...b, budget } : b)));

    const addTeamMember = (member: Omit<TeamMember, "id">) => {
        const id = `USR-${String(team.length + 1).padStart(3, "0")}`;
        setTeam((prev) => [...prev, { ...member, id }]);
    };
    const editTeamMember = (id: string, updates: Partial<TeamMember>) => setTeam((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    const removeTeamMember = (id: string) => setTeam((prev) => prev.filter((m) => m.id !== id));

    const toggleIntegration = (name: string) => setIntegrations((prev) => prev.map((i) => (i.name === name ? { ...i, connected: !i.connected } : i)));

    return (
        <SettingsContext.Provider value={{
            company, updateCompany, categories, addCategory, editCategory, deleteCategory,
            budgets, updateBudget, team, addTeamMember, editTeamMember, removeTeamMember,
            integrations, toggleIntegration, saved, setSaved,
        }}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const ctx = useContext(SettingsContext);
    if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
    return ctx;
}
