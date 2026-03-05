"use client";

import { useState, useEffect } from "react";

/**
 * A useState hook that persists to localStorage.
 * - Fixes hydration mismatch by returning initialValue on first render.
 * - On every state change after mount, saves to localStorage.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
    const [state, setState] = useState<T>(() => {
        if (typeof window === "undefined") return initialValue;
        try {
            const stored = window.localStorage.getItem(key);
            return stored ? (JSON.parse(stored) as T) : initialValue;
        } catch {
            return initialValue;
        }
    });

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isMounted) {
            try {
                window.localStorage.setItem(key, JSON.stringify(state));
            } catch {
                // Storage full or unavailable
            }
        }
    }, [key, state, isMounted]);

    return [isMounted ? state : initialValue, setState];
}
