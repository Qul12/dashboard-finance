"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { transactions as initialTransactions, type Transaction } from "@/lib/dummy-data";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface TransactionStore {
    transactions: Transaction[];
    addTransaction: (tx: Omit<Transaction, "id">) => void;
    editTransaction: (id: string, updates: Partial<Omit<Transaction, "id">>) => void;
    deleteTransaction: (id: string) => void;
    kpiData: {
        totalSaldo: number;
        pemasukanBulanIni: number;
        pengeluaranBulanIni: number;
        labaBersih: number;
        prevPemasukan: number;
        prevPengeluaran: number;
        prevLaba: number;
        prevSaldo: number;
    };
}

const TransactionContext = createContext<TransactionStore | null>(null);

export function TransactionProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useLocalStorage<Transaction[]>("findash-transactions", initialTransactions);

    const addTransaction = (tx: Omit<Transaction, "id">) => {
        const maxNum = transactions.reduce((max, t) => {
            const num = parseInt(t.id.replace("TXN-", ""), 10);
            return num > max ? num : max;
        }, 0);
        const id = `TXN-${String(maxNum + 1).padStart(3, "0")}`;
        setTransactions((prev) => [{ ...tx, id }, ...prev]);
    };

    const editTransaction = (id: string, updates: Partial<Omit<Transaction, "id">>) => {
        setTransactions((prev) => prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx)));
    };

    const deleteTransaction = (id: string) => {
        setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    };

    const kpiData = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

        let totalIncome = 0, totalExpense = 0;
        let currentMonthIncome = 0, currentMonthExpense = 0;
        let prevMonthIncome = 0, prevMonthExpense = 0;

        for (const tx of transactions) {
            const d = new Date(tx.date);
            const m = d.getMonth();
            const y = d.getFullYear();
            if (tx.type === "income") {
                totalIncome += tx.amount;
                if (m === currentMonth && y === currentYear) currentMonthIncome += tx.amount;
                if (m === prevMonth && y === prevYear) prevMonthIncome += tx.amount;
            } else {
                totalExpense += tx.amount;
                if (m === currentMonth && y === currentYear) currentMonthExpense += tx.amount;
                if (m === prevMonth && y === prevYear) prevMonthExpense += tx.amount;
            }
        }

        const basePrevIncome = prevMonthIncome || 423_800_000;
        const basePrevExpense = prevMonthExpense || 322_100_000;
        const totalSaldo = totalIncome - totalExpense;
        const labaBersih = currentMonthIncome - currentMonthExpense;
        const prevLaba = basePrevIncome - basePrevExpense;
        const prevSaldo = totalSaldo - labaBersih + prevLaba;

        return {
            totalSaldo, pemasukanBulanIni: currentMonthIncome, pengeluaranBulanIni: currentMonthExpense,
            labaBersih, prevPemasukan: basePrevIncome, prevPengeluaran: basePrevExpense, prevLaba, prevSaldo,
        };
    }, [transactions]);

    return (
        <TransactionContext.Provider value={{ transactions, addTransaction, editTransaction, deleteTransaction, kpiData }}>
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {
    const ctx = useContext(TransactionContext);
    if (!ctx) throw new Error("useTransactions must be used within TransactionProvider");
    return ctx;
}
