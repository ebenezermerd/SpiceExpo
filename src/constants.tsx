import { ProductData, DocumentThemeMap } from './types';
import { 
    FileCheck, BarChart3, Calendar, Globe, GitBranch, Clock 
} from 'lucide-react';

export const MOCK_PRODUCT_DATA: ProductData = {
    id: 1,
    name: "Ethiopian Berbere Spice Blend",
    slug: "ethiopian-berbere-spice",
    origin: "Addis Ababa, Ethiopia",
    grade: "Premium A+",
    packaging: "25kg / 50kg Bags",
    harvestSeason: "October - December",
    availability: "In Stock",
    heroImage: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800",
    gallery: [
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1599909533681-74665e1f5c79?w=800",
        "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=800"
    ],
    documents: [
        {
            id: 1,
            title: "Certificate of Analysis",
            type: "certificate_of_analysis",
            icon: "FileCheck",
            order: 1,
            subtitle: "Quality Assurance Report",
            file: { fileName: "COA_2024_BATCH_A.pdf", fileSize: "2.4 MB" }
        },
        {
            id: 2,
            title: "Annual Production Data",
            type: "annual_production_data",
            icon: "BarChart3",
            order: 2,
            subtitle: "Production Statistics 2024",
        },
        {
            id: 3,
            title: "Harvesting Calendar",
            type: "harvesting_calendar",
            icon: "Calendar",
            order: 3,
            subtitle: "Seasonal Schedule",
        },
        {
            id: 4,
            title: "Annual Export Capacity",
            type: "annual_export_capacity",
            icon: "Globe",
            order: 4,
            subtitle: "Global Distribution Overview",
        },
        {
            id: 5,
            title: "Production Flow Chart",
            type: "production_flow_chart",
            icon: "GitBranch",
            order: 5,
            subtitle: "Process Documentation",
        },
        {
            id: 6,
            title: "Production Timeline",
            type: "production_timeline",
            icon: "Clock",
            order: 6,
            subtitle: "Timeline & Milestones",
        }
    ],
    requiresPasscode: true,
    passcode: "1234"
};

export const DOCUMENT_THEMES: DocumentThemeMap = {
    'certificate_of_analysis': {
        gradient: 'from-blue-600 via-blue-500 to-cyan-500',
        glow: 'rgba(59, 130, 246, 0.4)',
        bg: 'rgba(59, 130, 246, 0.1)',
        border: 'rgba(59, 130, 246, 0.3)',
        accent: '#3B82F6',
        accentLight: 'rgba(59, 130, 246, 0.1)',
        icon: FileCheck,
        pattern: 'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)',
    },
    'annual_production_data': {
        gradient: 'from-emerald-600 via-emerald-500 to-teal-500',
        glow: 'rgba(16, 185, 129, 0.4)',
        bg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.3)',
        accent: '#10B981',
        accentLight: 'rgba(16, 185, 129, 0.1)',
        icon: BarChart3,
        pattern: 'radial-gradient(circle at 30% 70%, rgba(16, 185, 129, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(20, 184, 166, 0.1) 0%, transparent 50%)',
    },
    'harvesting_calendar': {
        gradient: 'from-orange-500 via-amber-500 to-yellow-500',
        glow: 'rgba(249, 115, 22, 0.4)',
        bg: 'rgba(249, 115, 22, 0.1)',
        border: 'rgba(249, 115, 22, 0.3)',
        accent: '#F97316',
        accentLight: 'rgba(249, 115, 22, 0.1)',
        icon: Calendar,
        pattern: 'radial-gradient(circle at 25% 75%, rgba(249, 115, 22, 0.15) 0%, transparent 50%), radial-gradient(circle at 75% 25%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)',
    },
    'annual_export_capacity': {
        gradient: 'from-purple-600 via-violet-500 to-fuchsia-500',
        glow: 'rgba(147, 51, 234, 0.4)',
        bg: 'rgba(147, 51, 234, 0.1)',
        border: 'rgba(147, 51, 234, 0.3)',
        accent: '#9333EA',
        accentLight: 'rgba(147, 51, 234, 0.1)',
        icon: Globe,
        pattern: 'radial-gradient(circle at 20% 80%, rgba(147, 51, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(217, 70, 239, 0.1) 0%, transparent 50%)',
    },
    'production_flow_chart': {
        gradient: 'from-teal-500 via-cyan-500 to-sky-500',
        glow: 'rgba(20, 184, 166, 0.4)',
        bg: 'rgba(20, 184, 166, 0.1)',
        border: 'rgba(20, 184, 166, 0.3)',
        accent: '#14B8A6',
        accentLight: 'rgba(20, 184, 166, 0.1)',
        icon: GitBranch,
        pattern: 'radial-gradient(circle at 30% 70%, rgba(20, 184, 166, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)',
    },
    'production_timeline': {
        gradient: 'from-pink-500 via-rose-500 to-red-500',
        glow: 'rgba(236, 72, 153, 0.4)',
        bg: 'rgba(236, 72, 153, 0.1)',
        border: 'rgba(236, 72, 153, 0.3)',
        accent: '#EC4899',
        accentLight: 'rgba(236, 72, 153, 0.1)',
        icon: Clock,
        pattern: 'radial-gradient(circle at 25% 75%, rgba(236, 72, 153, 0.15) 0%, transparent 50%), radial-gradient(circle at 75% 25%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)',
    },
};

export const DOCUMENT_ICONS: Record<string, any> = {
    'certificate_of_analysis': FileCheck,
    'annual_production_data': BarChart3,
    'harvesting_calendar': Calendar,
    'annual_export_capacity': Globe,
    'production_flow_chart': GitBranch,
    'production_timeline': Clock,
};
