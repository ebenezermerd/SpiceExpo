import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X } from 'lucide-react';

interface ProductHeroProps {
    heroImage: string;
    productName: string;
}

export default function ProductHero({ heroImage, productName }: ProductHeroProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isZoomed, setIsZoomed] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <div 
                    className="relative aspect-[4/3] rounded-3xl overflow-hidden"
                    style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                >
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

                    {/* Image */}
                    <img
                        src={heroImage}
                        alt={productName}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Floating badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="absolute top-4 left-4 z-20"
                    >
                        <div 
                            className="px-4 py-2 rounded-full backdrop-blur-md"
                            style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: '1px solid rgba(255, 255, 255, 0.1)'
                            }}
                        >
                            <span className="text-sm font-medium text-red-400">Premium Quality</span>
                        </div>
                    </motion.div>

                    {/* Zoom button */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setIsZoomed(true)}
                        className="absolute bottom-4 right-4 z-20 p-3 rounded-xl backdrop-blur-md hover:bg-white/20 transition-colors"
                        style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                    >
                        <Expand className="w-5 h-5 text-white" />
                    </motion.button>

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-red-500/30 rounded-tl-3xl" />
                    <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-red-500/30 rounded-br-3xl" />
                </div>
            </motion.div>

            {/* Fullscreen zoom modal */}
            <AnimatePresence>
                {isZoomed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                        style={{ background: 'rgba(0, 0, 0, 0.95)', backdropFilter: 'blur(20px)' }}
                        onClick={() => setIsZoomed(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="relative w-full max-w-4xl aspect-[4/3] rounded-3xl overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img 
                                src={heroImage} 
                                alt={productName} 
                                className="w-full h-full object-contain" 
                            />
                        </motion.div>
                        <button 
                            className="absolute top-6 right-6 p-3 rounded-xl backdrop-blur-md"
                            style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: '1px solid rgba(255, 255, 255, 0.1)'
                            }}
                            onClick={() => setIsZoomed(false)}
                        >
                            <X className="w-6 h-6 text-white" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}