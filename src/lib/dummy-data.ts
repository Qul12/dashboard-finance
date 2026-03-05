// ============================================================
// DUMMY DATA — Mock data for all pages in the finance dashboard
// ============================================================

export type TransactionType = "income" | "expense";

export interface Transaction {
    id: string;
    date: string;
    description: string;
    category: string;
    type: TransactionType;
    amount: number;
    client?: string;
    vendor?: string;
    status: "completed" | "pending" | "cancelled";
}

export interface KpiData {
    title: string;
    value: number;
    previousValue: number;
    prefix?: string;
    icon: string;
}

export interface CashFlowMonth {
    month: string;
    income: number;
    expense: number;
}

export interface ExpenseCategory {
    name: string;
    value: number;
    color: string;
}

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    role: "super_admin" | "finance_manager" | "employee";
    avatar: string;
    status: "active" | "invited";
}

export interface CategoryItem {
    id: string;
    name: string;
    type: TransactionType;
    count: number;
    color: string;
}

// ── KPI Data ────────────────────────────────────────────────
export const kpiData: KpiData[] = [
    {
        title: "Total Saldo",
        value: 1_284_500_000,
        previousValue: 1_145_200_000,
        prefix: "Rp",
        icon: "wallet",
    },
    {
        title: "Pemasukan Bulan Ini",
        value: 458_200_000,
        previousValue: 423_800_000,
        prefix: "Rp",
        icon: "trending-up",
    },
    {
        title: "Pengeluaran Bulan Ini",
        value: 312_700_000,
        previousValue: 322_100_000,
        prefix: "Rp",
        icon: "trending-down",
    },
    {
        title: "Laba Bersih",
        value: 145_500_000,
        previousValue: 101_700_000,
        prefix: "Rp",
        icon: "bar-chart",
    },
];

// ── Cash Flow 12 Months ───────────────────────────────────
export const cashFlowData: CashFlowMonth[] = [
    { month: "Mar", income: 380_000_000, expense: 290_000_000 },
    { month: "Apr", income: 410_000_000, expense: 310_000_000 },
    { month: "Mei", income: 395_000_000, expense: 285_000_000 },
    { month: "Jun", income: 450_000_000, expense: 340_000_000 },
    { month: "Jul", income: 420_000_000, expense: 300_000_000 },
    { month: "Ags", income: 480_000_000, expense: 350_000_000 },
    { month: "Sep", income: 460_000_000, expense: 330_000_000 },
    { month: "Okt", income: 440_000_000, expense: 310_000_000 },
    { month: "Nov", income: 490_000_000, expense: 360_000_000 },
    { month: "Des", income: 520_000_000, expense: 380_000_000 },
    { month: "Jan", income: 470_000_000, expense: 340_000_000 },
    { month: "Feb", income: 458_200_000, expense: 312_700_000 },
];

// ── Expense Breakdown ──────────────────────────────────────
export const expenseCategories: ExpenseCategory[] = [
    { name: "Gaji & HR", value: 125_000_000, color: "oklch(0.55 0.18 250)" },
    { name: "Operasional", value: 68_000_000, color: "oklch(0.55 0.17 155)" },
    { name: "Marketing", value: 45_000_000, color: "oklch(0.65 0.15 30)" },
    { name: "Software & IT", value: 32_000_000, color: "oklch(0.65 0.18 300)" },
    { name: "Pajak", value: 28_000_000, color: "oklch(0.75 0.16 70)" },
    { name: "Lainnya", value: 14_700_000, color: "oklch(0.6 0.1 200)" },
];

// ── Transactions ────────────────────────────────────────────
export const transactions: Transaction[] = [
    {
        id: "TXN-001",
        date: "2026-02-28",
        description: "Pembayaran Invoice #1042 — PT Maju Jaya",
        category: "Penjualan Produk",
        type: "income",
        amount: 85_000_000,
        client: "PT Maju Jaya",
        status: "completed",
    },
    {
        id: "TXN-002",
        date: "2026-02-27",
        description: "Gaji Karyawan Februari 2026",
        category: "Gaji & HR",
        type: "expense",
        amount: 125_000_000,
        vendor: "Internal Payroll",
        status: "completed",
    },
    {
        id: "TXN-003",
        date: "2026-02-26",
        description: "Google Ads Campaign Q1",
        category: "Marketing",
        type: "expense",
        amount: 15_000_000,
        vendor: "Google Ads",
        status: "completed",
    },
    {
        id: "TXN-004",
        date: "2026-02-25",
        description: "Pembayaran Konsultasi — CV Sentosa",
        category: "Jasa Konsultasi",
        type: "income",
        amount: 42_000_000,
        client: "CV Sentosa",
        status: "completed",
    },
    {
        id: "TXN-005",
        date: "2026-02-24",
        description: "Sewa Kantor Maret 2026",
        category: "Operasional",
        type: "expense",
        amount: 18_500_000,
        vendor: "PT Grha Properti",
        status: "pending",
    },
    {
        id: "TXN-006",
        date: "2026-02-23",
        description: "Langganan AWS Cloud Services",
        category: "Software & IT",
        type: "expense",
        amount: 8_200_000,
        vendor: "Amazon Web Services",
        status: "completed",
    },
    {
        id: "TXN-007",
        date: "2026-02-22",
        description: "Pembayaran Proyek Website — PT Digital Kreasi",
        category: "Penjualan Produk",
        type: "income",
        amount: 120_000_000,
        client: "PT Digital Kreasi",
        status: "completed",
    },
    {
        id: "TXN-008",
        date: "2026-02-21",
        description: "Pembelian Peralatan Kantor",
        category: "Operasional",
        type: "expense",
        amount: 5_600_000,
        vendor: "Toko Perlengkapan Kantor",
        status: "completed",
    },
    {
        id: "TXN-009",
        date: "2026-02-20",
        description: "Pajak PPh 21 Februari",
        category: "Pajak",
        type: "expense",
        amount: 28_000_000,
        vendor: "DJP Online",
        status: "pending",
    },
    {
        id: "TXN-010",
        date: "2026-02-19",
        description: "Pembayaran Retainer — PT Global Tech",
        category: "Jasa Konsultasi",
        type: "income",
        amount: 35_000_000,
        client: "PT Global Tech",
        status: "completed",
    },
    {
        id: "TXN-011",
        date: "2026-02-18",
        description: "Facebook & Instagram Ads",
        category: "Marketing",
        type: "expense",
        amount: 12_000_000,
        vendor: "Meta Business",
        status: "completed",
    },
    {
        id: "TXN-012",
        date: "2026-02-17",
        description: "Pembayaran Proyek Mobile App — PT Nusa Digital",
        category: "Penjualan Produk",
        type: "income",
        amount: 95_000_000,
        client: "PT Nusa Digital",
        status: "completed",
    },
];

// ── P&L Report Data ──────────────────────────────────────────
export const profitLossData = {
    revenue: [
        { name: "Penjualan Produk", amount: 300_000_000 },
        { name: "Jasa Konsultasi", amount: 77_000_000 },
        { name: "Pendapatan Lain-lain", amount: 81_200_000 },
    ],
    cogs: [
        { name: "Biaya Produksi", amount: 95_000_000 },
        { name: "Biaya Material", amount: 45_000_000 },
    ],
    operatingExpenses: [
        { name: "Gaji & HR", amount: 125_000_000 },
        { name: "Operasional", amount: 23_500_000 },
        { name: "Marketing", amount: 27_000_000 },
        { name: "Software & IT", amount: 8_200_000 },
        { name: "Pajak", amount: 28_000_000 },
    ],
};

// ── Team Members ──────────────────────────────────────────
export const teamMembers: TeamMember[] = [
    {
        id: "USR-001",
        name: "Fariqul Walid",
        email: "budi@company.co.id",
        role: "super_admin",
        avatar: "BS",
        status: "active",
    },
    {
        id: "USR-002",
        name: "Sari Dewi",
        email: "sari@company.co.id",
        role: "finance_manager",
        avatar: "SD",
        status: "active",
    },
    {
        id: "USR-003",
        name: "Andi Pratama",
        email: "andi@company.co.id",
        role: "employee",
        avatar: "AP",
        status: "active",
    },
    {
        id: "USR-004",
        name: "Rina Wulandari",
        email: "rina@company.co.id",
        role: "employee",
        avatar: "RW",
        status: "invited",
    },
];

// ── Transaction Categories ───────────────────────────────
export const categoryItems: CategoryItem[] = [
    { id: "CAT-001", name: "Penjualan Produk", type: "income", count: 45, color: "#3b82f6" },
    { id: "CAT-002", name: "Jasa Konsultasi", type: "income", count: 18, color: "#06b6d4" },
    { id: "CAT-003", name: "Investasi", type: "income", count: 5, color: "#8b5cf6" },
    { id: "CAT-004", name: "Pendapatan Lain", type: "income", count: 12, color: "#10b981" },
    { id: "CAT-005", name: "Gaji & HR", type: "expense", count: 24, color: "#ef4444" },
    { id: "CAT-006", name: "Operasional", type: "expense", count: 38, color: "#f97316" },
    { id: "CAT-007", name: "Marketing", type: "expense", count: 15, color: "#ec4899" },
    { id: "CAT-008", name: "Software & IT", type: "expense", count: 22, color: "#6366f1" },
    { id: "CAT-009", name: "Pajak", type: "expense", count: 12, color: "#eab308" },
    { id: "CAT-010", name: "Lainnya", type: "expense", count: 8, color: "#64748b" },
];

// ── Budget Data ──────────────────────────────────────────
export const budgetData = [
    { category: "Marketing", budget: 50_000_000, spent: 27_000_000 },
    { category: "Gaji & HR", budget: 130_000_000, spent: 125_000_000 },
    { category: "Operasional", budget: 30_000_000, spent: 23_500_000 },
    { category: "Software & IT", budget: 15_000_000, spent: 8_200_000 },
    { category: "Pajak", budget: 30_000_000, spent: 28_000_000 },
];

export const roleLabels: Record<string, string> = {
    super_admin: "Super Admin",
    finance_manager: "Finance Manager",
    employee: "Employee",
};
