import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    ChevronRight, Sparkles, FileCheck 
} from 'lucide-react';
import DocumentDialog from './DocumentDialog';
import { ProductData, ProductDocument } from '../../types';
import { DOCUMENT_THEMES, DOCUMENT_ICONS } from '../../constants';

interface ProductInfoProps {
    product: ProductData;
}

export default function ProductInfo({ product }: ProductInfoProps) {
    const [selectedDocument, setSelectedDocument] = useState<ProductDocument | null>(null);
    const [hoveredDoc, setHoveredDoc] = useState<number | null>(null);

    const documents = product.documents || [];

    return (
        <>
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6 h-full flex flex-col"
            >
                {/* Product Name */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
                        {product.name}
                    </h1>
                    <p className="text-white/60 text-sm leading-relaxed">
                        Premium grade specialty product sourced directly from certified farms in {product.origin}. 
                        Each batch undergoes rigorous quality testing to ensure exceptional standards.
                    </p>
                </motion.div>

                {/* Documents Section Header */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-3"
                >
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-red-500" />
                        <span className="text-white/80 text-sm font-medium">Product Documentation</span>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
                </motion.div>

                {/* Documents Grid - Creative Layout */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex-1"
                >
                    <div className="grid grid-cols-2 gap-3 h-full">
                        {documents.slice(0, 6).map((doc, idx) => {
                            const theme = DOCUMENT_THEMES[doc.type] || DOCUMENT_THEMES['certificate_of_analysis'];
                            const IconComponent = DOCUMENT_ICONS[doc.type] || FileCheck;
                            const isHovered = hoveredDoc === doc.id;
                            
                            // Make first two items larger
                            const isLarge = idx < 2;
                            
                            return (
                                <motion.div
                                    key={doc.id || idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.1 * idx }}
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    onMouseEnter={() => setHoveredDoc(doc.id)}
                                    onMouseLeave={() => setHoveredDoc(null)}
                                    onClick={() => setSelectedDocument(doc)}
                                    className={`relative cursor-pointer group overflow-hidden rounded-2xl transition-all duration-300 ${isLarge ? 'row-span-1' : ''}`}
                                    style={{
                                        background: theme.bg,
                                        border: `1px solid ${isHovered ? theme.border : 'rgba(255,255,255,0.08)'}`,
                                        minHeight: isLarge ? '120px' : '100px',
                                    }}
                                >
                                    {/* Animated gradient background on hover */}
                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                                    />
                                    
                                    {/* Glow effect */}
                                    <motion.div
                                        className="absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                                        style={{ background: theme.bg }}
                                    />

                                    {/* Content */}
                                    <div className="relative z-10 p-4 h-full flex flex-col">
                                        {/* Icon and Title Row */}
                                        <div className="flex items-start gap-3 mb-2">
                                            <motion.div
                                                className={`p-2 rounded-xl bg-gradient-to-br ${theme.gradient} flex-shrink-0`}
                                                animate={isHovered ? { rotate: [0, -5, 5, 0] } : {}}
                                                transition={{ duration: 0.5 }}
                                                style={{ boxShadow: isHovered ? `0 4px 20px ${theme.accent}40` : 'none' }}
                                            >
                                                <IconComponent className="w-4 h-4 text-white" />
                                            </motion.div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-white font-medium text-sm leading-tight truncate">
                                                    {doc.title}
                                                </h3>
                                                {doc.subtitle && (
                                                    <p className="text-white/40 text-xs mt-0.5 truncate">
                                                        {doc.subtitle}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* View indicator */}
                                        <div className="mt-auto flex items-center justify-between">
                                            <motion.span
                                                className="text-xs font-medium flex items-center gap-1"
                                                style={{ color: theme.accent }}
                                                animate={isHovered ? { x: 4 } : { x: 0 }}
                                            >
                                                View Details
                                                <ChevronRight className="w-3 h-3" />
                                            </motion.span>
                                            
                                            {/* Animated dots */}
                                            <div className="flex gap-1">
                                                {[0, 1, 2].map((i) => (
                                                    <motion.div
                                                        key={i}
                                                        className="w-1 h-1 rounded-full"
                                                        style={{ background: theme.accent }}
                                                        animate={isHovered ? {
                                                            scale: [1, 1.5, 1],
                                                            opacity: [0.5, 1, 0.5],
                                                        } : { scale: 1, opacity: 0.3 }}
                                                        transition={{ 
                                                            duration: 0.8, 
                                                            repeat: isHovered ? Infinity : 0,
                                                            delay: i * 0.15 
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Corner accent */}
                                    <div 
                                        className="absolute -bottom-6 -right-6 w-16 h-16 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
                                        style={{ background: theme.accent }}
                                    />
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Bottom Info Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex items-center justify-between pt-4 border-t border-white/10"
                >
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-white/50 text-xs">All documents verified</span>
                        </div>
                    </div>
                    <div className="text-white/30 text-xs">
                        {documents.length} documents available
                    </div>
                </motion.div>
            </motion.div>

            {/* Document Dialog */}
            <DocumentDialog
                document={selectedDocument}
                open={!!selectedDocument}
                onClose={() => setSelectedDocument(null)}
            />
        </>
    );
}