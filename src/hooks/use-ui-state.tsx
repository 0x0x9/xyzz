
'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Product } from '@/lib/products';

// Helper function to safely access localStorage
const getFromLocalStorage = (key: string, defaultValue: any) => {
    if (typeof window === 'undefined') {
        return defaultValue;
    }
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Error reading from localStorage key “${key}”:`, error);
        return defaultValue;
    }
};

const setToLocalStorage = (key: string, value: any) => {
    if (typeof window === 'undefined') {
        return;
    }
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error writing to localStorage key “${key}”:`, error);
    }
};

interface ProductHeaderState {
    isVisible: boolean;
    product: Product | null;
    price: number;
}

interface UIStateContextType {
    isBannerVisible: boolean;
    setBannerVisible: (isVisible: boolean) => void;
    isGlassTheme: boolean;
    setGlassTheme: (isGlass: boolean) => void;
    accentColor: string;
    setAccentColor: (color: string) => void;
    productHeaderState: ProductHeaderState;
    setProductHeaderState: (state: Partial<ProductHeaderState>) => void;
}

const UIStateContext = createContext<UIStateContextType | undefined>(undefined);

export function UIStateProvider({ children }: { children: ReactNode }) {
    const [isBannerVisible, setBannerVisible] = useState(
        () => getFromLocalStorage('isBannerVisible', true)
    );
    const [isGlassTheme, setGlassTheme] = useState(
        () => getFromLocalStorage('isGlassTheme', true)
    );
     const [accentColor, setAccentColor] = useState(
        () => getFromLocalStorage('accentColor', '217 91% 60%')
    );
    const [productHeaderState, setProductHeaderStateInternal] = useState<ProductHeaderState>({
        isVisible: false,
        product: null,
        price: 0,
    });

    const setProductHeaderState = (state: Partial<ProductHeaderState>) => {
        setProductHeaderStateInternal(prevState => ({ ...prevState, ...state }));
    };
    

    useEffect(() => {
        setToLocalStorage('isBannerVisible', isBannerVisible);
    }, [isBannerVisible]);
    
    useEffect(() => {
        setToLocalStorage('isGlassTheme', isGlassTheme);
        if (typeof window !== 'undefined') {
            document.body.classList.toggle('glass-theme', isGlassTheme);
        }
    }, [isGlassTheme]);

    useEffect(() => {
        setToLocalStorage('accentColor', accentColor);
    }, [accentColor]);


    return (
        <UIStateContext.Provider value={{ 
            isBannerVisible, 
            setBannerVisible, 
            isGlassTheme, 
            setGlassTheme, 
            accentColor, 
            setAccentColor, 
            productHeaderState, 
            setProductHeaderState 
        }}>
            {children}
        </UIStateContext.Provider>
    );
}

export function useUIState() {
    const context = useContext(UIStateContext);
    if (context === undefined) {
        throw new Error('useUIState must be used within a UIStateProvider');
    }
    return context;
}
