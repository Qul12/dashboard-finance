"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Landmark, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulasi login — langsung redirect ke dashboard
        setTimeout(() => {
            router.push("/dashboard");
        }, 800);
    };

    return (
        <div className="min-h-screen flex bg-background">
            {/* ══════════════ LEFT PANEL — BRANDING ══════════════ */}
            <div
                className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center"
                style={{
                    background:
                        "linear-gradient(135deg, oklch(0.35 0.15 255), oklch(0.55 0.18 250), oklch(0.45 0.2 280))",
                }}
            >
                {/* Decorative blobs */}
                <div
                    className="absolute top-20 left-20 w-72 h-72 rounded-full opacity-20"
                    style={{ background: "oklch(0.7 0.18 250)", filter: "blur(80px)" }}
                />
                <div
                    className="absolute bottom-32 right-16 w-96 h-96 rounded-full opacity-15"
                    style={{ background: "oklch(0.6 0.2 300)", filter: "blur(100px)" }}
                />
                <div
                    className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full opacity-10"
                    style={{ background: "oklch(0.8 0.15 200)", filter: "blur(60px)" }}
                />

                <div className="relative z-10 text-center px-12 max-w-md">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm mb-6 mx-auto border border-white/20">
                        <Landmark className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4 font-heading">
                        FinDash
                    </h1>
                    <p className="text-lg text-white/80 leading-relaxed">
                        Kelola keuangan perusahaan Anda dengan mudah. Pantau arus kas,
                        lacak pengeluaran, dan buat laporan yang akurat.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-8 text-white/60 text-sm">
                        <div>
                            <p className="text-2xl font-bold text-white">500+</p>
                            <p>Perusahaan</p>
                        </div>
                        <div className="h-8 w-px bg-white/20" />
                        <div>
                            <p className="text-2xl font-bold text-white">Rp 10T</p>
                            <p>Arus kas terpantau</p>
                        </div>
                        <div className="h-8 w-px bg-white/20" />
                        <div>
                            <p className="text-2xl font-bold text-white">99.9%</p>
                            <p>Uptime</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ══════════════ RIGHT PANEL — LOGIN FORM ══════════════ */}
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="lg:hidden text-center mb-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground mx-auto mb-3">
                            <Landmark className="h-6 w-6" />
                        </div>
                        <h1 className="text-2xl font-bold font-heading">FinDash</h1>
                    </div>

                    {/* Login card */}
                    <div className="rounded-2xl border bg-card p-8 shadow-lg animate-scale-in">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold font-heading">
                                Selamat Datang
                            </h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                Masuk ke akun Anda untuk melanjutkan
                            </p>
                        </div>

                        <form className="space-y-4" onSubmit={handleLogin}>
                            {/* Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium">
                                    Email
                                </Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="nama@perusahaan.co.id"
                                        className="pl-9 h-11"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-sm font-medium">
                                        Password
                                    </Label>
                                    <button
                                        type="button"
                                        className="text-xs text-primary hover:underline"
                                    >
                                        Lupa password?
                                    </button>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="········"
                                        className="pl-9 pr-10 h-11"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Login button */}
                            <Button
                                type="submit"
                                className="w-full h-11 font-semibold shadow-md shadow-primary/25 mt-2"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                        Masuk...
                                    </span>
                                ) : (
                                    "Masuk"
                                )}
                            </Button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border" />
                            </div>
                            <span className="relative flex justify-center">
                                <span className="bg-card px-3 text-xs text-muted-foreground">
                                    atau
                                </span>
                            </span>
                        </div>

                        {/* SSO Buttons */}
                        <div className="space-y-3">
                            <Button variant="outline" className="w-full h-11 gap-3" asChild>
                                <Link href="/dashboard">
                                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                                        <path
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                                            fill="#4285F4"
                                        />
                                        <path
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                            fill="#34A853"
                                        />
                                        <path
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                            fill="#FBBC05"
                                        />
                                        <path
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                            fill="#EA4335"
                                        />
                                    </svg>
                                    Masuk dengan Google
                                </Link>
                            </Button>
                            <Button variant="outline" className="w-full h-11 gap-3" asChild>
                                <Link href="/dashboard">
                                    <svg
                                        className="h-5 w-5"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M11.4 24H0V12.6L4.8 7.8h6.6V24zM24 24H12.6V7.8H24V24zM11.4 7.2H4.8L11.4 0v7.2zM24 7.2h-6.6V0L24 7.2z" />
                                    </svg>
                                    Masuk dengan Microsoft
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-xs text-muted-foreground mt-6">
                        Belum punya akun?{" "}
                        <button className="text-primary hover:underline font-medium">
                            Hubungi Admin
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
