import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import PasscodeScreen from './components/product/PasscodeScreen';
import ProductHero from './components/product/ProductHero';
import ProductGallery from './components/product/ProductGallery';
import ProductInfo from './components/product/ProductInfo';
import { MOCK_PRODUCT_DATA } from './constants';
import { ProductData } from './types';

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [product, setProduct] = useState<ProductData | null>(null);
    const [requiresPasscode, setRequiresPasscode] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            setProduct(MOCK_PRODUCT_DATA);
            setRequiresPasscode(MOCK_PRODUCT_DATA.requiresPasscode);
            
            if (!MOCK_PRODUCT_DATA.requiresPasscode) {
                setIsAuthenticated(true);
            }
            
            setIsLoading(false);
        };

        fetchProduct();
    }, []);

    const handlePasscodeSuccess = () => {
        setIsAuthenticated(true);
    };

    // Loading state
    if (isLoading) {
        return (
            <div 
                className="min-h-screen flex items-center justify-center"
                style={{
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f0f1a 100%)'
                }}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                        <Loader2 className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    </motion.div>
                    <p className="text-white/50">Loading product details...</p>
                </motion.div>
            </div>
        );
    }

    // Passcode screen
    if (requiresPasscode && !isAuthenticated) {
        return (
            <AnimatePresence mode="wait">
                <PasscodeScreen 
                    onSuccess={handlePasscodeSuccess} 
                    correctPasscode={product?.passcode || "1234"}
                />
            </AnimatePresence>
        );
    }

    if (!product) return null;

    // Main product view
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key="product-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f0f1a 100%)'
                }}
            >
                {/* Animated background elements */}
                <div className="fixed inset-0 pointer-events-none">
                    <motion.div 
                        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[100px]"
                        style={{ background: 'rgba(220, 38, 38, 0.08)' }}
                        animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.5, 0.8, 0.5] 
                        }}
                        transition={{ duration: 6, repeat: Infinity }}
                    />
                    <motion.div 
                        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[80px]"
                        style={{ background: 'rgba(220, 38, 38, 0.1)' }}
                        animate={{ 
                            scale: [1.1, 1, 1.1],
                            opacity: [0.8, 0.5, 0.8] 
                        }}
                        transition={{ duration: 6, repeat: Infinity, delay: 1.5 }}
                    />
                </div>

                {/* Grid overlay */}
                <div 
                    className="fixed inset-0 pointer-events-none"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)',
                        backgroundSize: '60px 60px'
                    }}
                />

                <div className="relative z-10 h-screen">
                    {/* Floating Logo Card */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-4 left-4 z-50"
                    >
                        <div 
                            className="flex items-center gap-3 px-4 py-3 rounded-2xl backdrop-blur-xl"
                            style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
                            }}
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">E</span>
                            </div>
                            <div>
                                <h1 className="font-semibold text-sm text-white">Ethiopian Exports</h1>
                                <p className="text-xs text-white/50">Quality Verified</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Main Content - Full View */}
                    <main className="h-full pt-20 sm:pt-6">
                        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                            <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 h-full">
                                {/* Left Column - Hero & Gallery */}
                                <div 
                                    className="flex flex-col gap-4 overflow-y-auto pr-2 lg:pr-4 no-scrollbar" 
                                    style={{ 
                                        maxHeight: 'calc(100vh - 48px)',
                                    }}
                                >
                                    <ProductHero heroImage={product.heroImage} productName={product.name} />
                                    <ProductGallery gallery={product.gallery} productName={product.name} />
                                </div>

                                {/* Right Column - Product Info with Documents */}
                                <div 
                                    className="overflow-y-auto no-scrollbar" 
                                    style={{ 
                                        maxHeight: 'calc(100vh - 48px)',
                                    }}
                                >
                                    <ProductInfo product={product} />
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}