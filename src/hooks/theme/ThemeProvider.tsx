import {createContext, type ReactNode, useCallback, useContext, useEffect, useState} from "react";

type ThemeState = 'light' | 'dark';

function getPreferredTheme():ThemeState {
    let theme = document.documentElement.getAttribute('data-bs-theme');
    if (!theme) {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return theme === 'dark' ? 'dark' : 'light';
}

const ThemeContext = createContext<ThemeState>(getPreferredTheme());

export interface ThemeProviderProps {
    children: ReactNode;
}

export default function ThemeProvider({children}:ThemeProviderProps) {
    const [theme, setTheme] = useState<ThemeState>(getPreferredTheme());

    const themeListener = useCallback((mutations:MutationRecord[]) => {
        for (const mutation of mutations) {
            if (mutation.attributeName === 'data-bs-theme') {
                setTheme(getPreferredTheme());
            }
        }
    }, []);

    useEffect(() => {
        const target = document.documentElement;
        const observer = new MutationObserver(themeListener);
        observer.observe(target, {attributes: true, attributeFilter: ['data-bs-theme']});
        return () => observer.disconnect();
    }, [themeListener])

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext);
