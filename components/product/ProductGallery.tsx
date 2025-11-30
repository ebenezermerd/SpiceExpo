import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
    gallery: string[];
    productName: string;
}

export default function ProductGallery({ gallery, productName }: ProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    if (!gallery || gallery.length === 0) return null;

    const nextImage = () => {
        setActiveIndex((prev) => (prev + 1) % gallery.length);
    };

    const prevImage = () => {
        setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
        >
            <h3 className="text-sm font-medium text-white/50">Gallery</h3>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
                {gallery.map((image, index) => (
                    <motion.button
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        onClick={() => setActiveIndex(index)}
                        className={`
                            relative aspect-square rounded-xl overflow-hidden
                            transition-all duration-300
                            ${activeIndex === index
                                ? "ring-2 ring-red-500 ring-offset-2 ring-offset-slate-900"
                                : "opacity-60 hover:opacity-100"
                            }
                        `}
                    >
                        <img
                            src={image}
                            alt={`${productName} - Image ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </motion.button>
                ))}
            </div>

            {/* Large Preview */}
            <div 
                className="relative aspect-video rounded-2xl overflow-hidden"
                style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                    >
                        <img
                            src={gallery[activeIndex]}
                            alt={`${productName} - Gallery image`}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="absolute inset-0 flex items-center justify-between p-4">
                    <button 
                        onClick={prevImage} 
                        className="p-2 rounded-full backdrop-blur-md hover:bg-white/20 transition-colors"
                        style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </button>
                    <button 
                        onClick={nextImage} 
                        className="p-2 rounded-full backdrop-blur-md hover:bg-white/20 transition-colors"
                        style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Indicator dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {gallery.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`
                                h-2 rounded-full transition-all duration-300
                                ${activeIndex === index ? "w-6 bg-red-500" : "w-2 bg-white/50 hover:bg-white/80"}
                            `}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}