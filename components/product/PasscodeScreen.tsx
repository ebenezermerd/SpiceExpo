import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Fingerprint, CheckCircle2, XCircle } from 'lucide-react';

interface PasscodeScreenProps {
    onSuccess: () => void;
    correctPasscode?: string;
}

export default function PasscodeScreen({ onSuccess, correctPasscode = "1234" }: PasscodeScreenProps) {
    const [passcode, setPasscode] = useState<string[]>(["", "", "", ""]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const [shake, setShake] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    useEffect(() => {
        const fullPasscode = passcode.join("");
        if (fullPasscode.length === 4) {
            if (fullPasscode === correctPasscode) {
                setSuccess(true);
                setTimeout(() => {
                    onSuccess();
                }, 1500);
            } else {
                setError(true);
                setShake(true);
                setTimeout(() => {
                    setShake(false);
                    setError(false);
                    setPasscode(["", "", "", ""]);
                    setActiveIndex(0);
                    inputRefs.current[0]?.focus();
                }, 1000);
            }
        }
    }, [passcode, correctPasscode, onSuccess]);

    const handleInput = (index: number, value: string) => {
        if (success) return;

        const newValue = value.slice(-1);
        if (!/^\d*$/.test(newValue)) return;

        const newPasscode = [...passcode];
        newPasscode[index] = newValue;
        setPasscode(newPasscode);

        if (newValue && index < 3) {
            setActiveIndex(index + 1);
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !passcode[index] && index > 0) {
            setActiveIndex(index - 1);
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleNumpadClick = (num: string | number) => {
        if (success) return;

        if (num === "delete") {
            if (activeIndex > 0 || passcode[0]) {
                const newIndex = passcode[activeIndex] ? activeIndex : Math.max(0, activeIndex - 1);
                const newPasscode = [...passcode];
                newPasscode[newIndex] = "";
                setPasscode(newPasscode);
                setActiveIndex(newIndex);
                inputRefs.current[newIndex]?.focus();
            }
            return;
        }

        if (activeIndex < 4) {
            const newPasscode = [...passcode];
            newPasscode[activeIndex] = String(num);
            setPasscode(newPasscode);
            if (activeIndex < 3) {
                setActiveIndex(activeIndex + 1);
                inputRefs.current[activeIndex + 1]?.focus();
            }
        }
    };

    const numpadKeys = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "delete"];

    return (
        <div 
            className="fixed inset-0 overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f0f1a 100%)'
            }}
        >
            {/* Animated background */}
            <div className="absolute inset-0">
                <motion.div 
                    className="absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-3xl"
                    style={{ background: 'rgba(220, 38, 38, 0.08)' }}
                    animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5] 
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div 
                    className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-3xl"
                    style={{ background: 'rgba(220, 38, 38, 0.12)' }}
                    animate={{ 
                        scale: [1.2, 1, 1.2],
                        opacity: [0.8, 0.5, 0.8] 
                    }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                />
            </div>

            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-sm"
                >
                    {/* Header */}
                    <div className="text-center mb-10">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                            className="relative w-20 h-20 mx-auto mb-6"
                        >
                            <motion.div 
                                className="absolute inset-0 rounded-full"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.3), rgba(220, 38, 38, 0.1))'
                                }}
                                animate={{
                                    boxShadow: [
                                        '0 0 20px rgba(220, 38, 38, 0.3)',
                                        '0 0 40px rgba(220, 38, 38, 0.5)',
                                        '0 0 20px rgba(220, 38, 38, 0.3)'
                                    ]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <div 
                                className="absolute inset-1 rounded-full flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)' }}
                            >
                                <AnimatePresence mode="wait">
                                    {success ? (
                                        <motion.div
                                            key="success"
                                            initial={{ scale: 0, rotate: -180 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            className="text-emerald-500"
                                        >
                                            <CheckCircle2 className="w-10 h-10" />
                                        </motion.div>
                                    ) : error ? (
                                        <motion.div 
                                            key="error" 
                                            initial={{ scale: 0 }} 
                                            animate={{ scale: 1 }} 
                                            className="text-red-500"
                                        >
                                            <XCircle className="w-10 h-10" />
                                        </motion.div>
                                    ) : (
                                        <motion.div key="shield" className="text-red-500">
                                            <Shield className="w-10 h-10" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-2xl font-semibold mb-2 text-white"
                        >
                            {success ? "Access Granted" : "Secure Access"}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-white/50 text-sm"
                        >
                            {success ? "Redirecting to product details..." : "Enter the 4-digit passcode to view product details"}
                        </motion.p>
                    </div>

                    {/* Passcode Input */}
                    <motion.div
                        animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                        transition={{ duration: 0.4 }}
                        className="flex justify-center gap-4 mb-10"
                    >
                        {passcode.map((digit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                className="relative"
                            >
                                <input
                                    ref={(el) => { inputRefs.current[index] = el; }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleInput(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    onFocus={() => setActiveIndex(index)}
                                    className={`
                                        w-16 h-20 text-center text-3xl font-mono rounded-2xl
                                        transition-all duration-300 outline-none
                                        ${error 
                                            ? "border-red-500 bg-red-500/10" 
                                            : success 
                                            ? "border-emerald-500 bg-emerald-500/10" 
                                            : activeIndex === index 
                                            ? "border-red-500" 
                                            : "border-white/10"
                                        }
                                        ${digit ? "text-white" : "text-white/50"}
                                    `}
                                    style={{
                                        background: error 
                                            ? 'rgba(239, 68, 68, 0.1)' 
                                            : success 
                                            ? 'rgba(16, 185, 129, 0.1)' 
                                            : 'rgba(255, 255, 255, 0.05)',
                                        border: '2px solid',
                                        borderColor: error 
                                            ? '#ef4444' 
                                            : success 
                                            ? '#10b981' 
                                            : activeIndex === index 
                                            ? '#dc2626' 
                                            : 'rgba(255, 255, 255, 0.1)'
                                    }}
                                    disabled={success}
                                />
                                {digit && !success && !error && (
                                    <motion.div
                                        layoutId={`dot-${index}`}
                                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                                    >
                                        <div className="w-4 h-4 rounded-full bg-red-500" />
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Numpad */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="grid grid-cols-3 gap-4 max-w-xs mx-auto"
                    >
                        {numpadKeys.map((num, index) => (
                            <motion.button
                                key={index}
                                whileHover={num !== "" ? { scale: 1.05 } : {}}
                                whileTap={num !== "" ? { scale: 0.95 } : {}}
                                onClick={() => num !== "" && handleNumpadClick(num)}
                                disabled={success || num === ""}
                                className={`
                                    h-16 rounded-2xl font-mono text-xl transition-all duration-200
                                    ${num === "" ? "opacity-0 cursor-default" : ""}
                                    ${num === "delete" ? "text-white/50 text-base" : "text-white"}
                                    disabled:opacity-50 disabled:cursor-not-allowed
                                `}
                                style={{
                                    background: typeof num === "number" 
                                        ? 'rgba(255, 255, 255, 0.05)' 
                                        : 'transparent',
                                    border: typeof num === "number" 
                                        ? '1px solid rgba(255, 255, 255, 0.1)' 
                                        : 'none'
                                }}
                            >
                                {num === "delete" ? (
                                    <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414-6.414a2 2 0 011.414-.586H19a2 2 0 012 2v10a2 2 0 01-2 2h-8.172a2 2 0 01-1.414-.586L3 12z"
                                        />
                                    </svg>
                                ) : (
                                    num
                                )}
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Security Badge */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="flex items-center justify-center gap-2 mt-10 text-white/30 text-xs"
                    >
                        <Lock className="w-3 h-3" />
                        <span>Protected by End-to-End Encryption</span>
                        <Fingerprint className="w-3 h-3 ml-2" />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}