import { LucideIcon } from 'lucide-react';

export interface ProductDocument {
    id: number;
    title: string;
    type: string;
    icon: string;
    order: number;
    subtitle: string;
    file?: {
        fileName: string;
        fileSize?: string;
    };
}

export interface ProductData {
    id: number;
    name: string;
    slug: string;
    origin: string;
    grade: string;
    packaging: string;
    harvestSeason: string;
    availability: string;
    heroImage: string;
    gallery: string[];
    documents: ProductDocument[];
    requiresPasscode: boolean;
    passcode: string;
}

export interface ThemeConfig {
    gradient: string;
    bg: string;
    border: string;
    accent: string;
    accentLight?: string;
    glow?: string;
    icon?: LucideIcon;
    pattern?: string;
}

export interface DocumentThemeMap {
    [key: string]: ThemeConfig;
}