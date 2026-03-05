"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

type PreviewMode = "desktop" | "mobile";

interface PreviewStore {
    previewMode: PreviewMode;
    setPreviewMode: (mode: PreviewMode) => void;
}

const PreviewContext = createContext<PreviewStore | null>(null);

export function PreviewProvider({ children }: { children: ReactNode }) {
    const [previewMode, setPreviewMode] = useLocalStorage<PreviewMode>("findash-preview", "desktop");
    return (
        <PreviewContext.Provider value={{ previewMode, setPreviewMode }}>
            {children}
        </PreviewContext.Provider>
    );
}

export function usePreview() {
    const ctx = useContext(PreviewContext);
    if (!ctx) throw new Error("usePreview must be used within PreviewProvider");
    return ctx;
}
