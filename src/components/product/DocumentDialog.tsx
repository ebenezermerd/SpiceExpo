import React from 'react';
import { motion } from 'framer-motion';
import { 
    X, FileText, Calendar, BarChart3, Globe, GitBranch, Clock,
    CheckCircle, Shield, Leaf, Beaker, Award, TrendingUp,
    MapPin, Package, Truck, Factory, Users, Thermometer,
    Droplets, Sun, CircleDot, Microscope, FlaskConical, Sparkles,
    Scale
} from 'lucide-react';
import { Dialog, DialogContent } from '../ui/Dialog';
import { ProductDocument, ThemeConfig } from '../../types';
import { DOCUMENT_THEMES } from '../../constants';

// ---- Content Components ----

const CertificateOfAnalysisContent = ({ theme }: { theme: ThemeConfig }) => (
    <div className="space-y-6">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 p-4 rounded-2xl"
            style={{ background: theme.accentLight, border: `1px solid ${theme.accent}20` }}
        >
            <div className="p-3 rounded-xl" style={{ background: `${theme.accent}20` }}>
                <Microscope className="w-6 h-6" style={{ color: theme.accent }} />
            </div>
            <div>
                <p className="text-white font-semibold">Certified Laboratory Analysis</p>
                <p className="text-white/50 text-sm">Ethiopian Standards Agency • ISO 17025 Accredited</p>
            </div>
            <div className="ml-auto">
                <Shield className="w-8 h-8" style={{ color: theme.accent }} />
            </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
            {[
                { label: 'Purity Level', value: '99.7%', icon: Sparkles, status: 'Excellent' },
                { label: 'Moisture Content', value: '≤ 11.2%', icon: Droplets, status: 'Optimal' },
                { label: 'Foreign Matter', value: '< 0.1%', icon: FlaskConical, status: 'Clean' },
                { label: 'Microbial Load', value: 'Pass', icon: Beaker, status: 'Safe' },
            ].map((item, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * idx }}
                    className="p-4 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                    <div className="flex items-center gap-2 mb-2">
                        <item.icon className="w-4 h-4" style={{ color: theme.accent }} />
                        <span className="text-white/50 text-xs">{item.label}</span>
                    </div>
                    <p className="text-white text-xl font-bold">{item.value}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${theme.accent}20`, color: theme.accent }}>
                        {item.status}
                    </span>
                </motion.div>
            ))}
        </div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
            <div className="p-4 border-b border-white/10">
                <h4 className="text-white font-semibold flex items-center gap-2">
                    <FileText className="w-4 h-4" style={{ color: theme.accent }} />
                    Chemical Composition Analysis
                </h4>
            </div>
            <div className="divide-y divide-white/5">
                {[
                    { compound: 'Capsaicin', value: '2.4%', range: '2.0 - 3.0%' },
                    { compound: 'Essential Oils', value: '8.7%', range: '7.0 - 10.0%' },
                    { compound: 'Oleoresin', value: '15.2%', range: '12.0 - 18.0%' },
                    { compound: 'Ash Content', value: '5.8%', range: '< 8.0%' },
                    { compound: 'Crude Fiber', value: '21.3%', range: '18.0 - 25.0%' },
                ].map((row, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                        <span className="text-white/70">{row.compound}</span>
                        <div className="flex items-center gap-4">
                            <span className="text-white font-medium">{row.value}</span>
                            <span className="text-white/40 text-sm">({row.range})</span>
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>

        <div className="flex flex-wrap gap-3">
            {['ISO 22000', 'HACCP', 'FDA Compliant', 'EU Standard'].map((cert, idx) => (
                <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full"
                    style={{ background: `${theme.accent}15`, border: `1px solid ${theme.accent}30` }}
                >
                    <Award className="w-4 h-4" style={{ color: theme.accent }} />
                    <span className="text-white text-sm">{cert}</span>
                </motion.div>
            ))}
        </div>
    </div>
);

const AnnualProductionDataContent = ({ theme }: { theme: ThemeConfig }) => (
    <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
            {[
                { label: 'Total Output', value: '2,450', unit: 'MT', trend: '+12%' },
                { label: 'Facilities', value: '4', unit: 'Plants', trend: 'Active' },
                { label: 'Efficiency', value: '94.2', unit: '%', trend: '+3.1%' },
            ].map((stat, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="text-center p-4 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-white/40 text-sm">{stat.unit}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full mt-2 inline-block" style={{ background: `${theme.accent}20`, color: theme.accent }}>
                        {stat.trend}
                    </span>
                </motion.div>
            ))}
        </div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" style={{ color: theme.accent }} />
                Monthly Production Volume (MT)
            </h4>
            <div className="flex items-end gap-2 h-40">
                {[65, 78, 82, 95, 88, 92, 100, 85, 90, 88, 75, 82].map((height, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.3 + idx * 0.05, duration: 0.5 }}
                        className="flex-1 rounded-t-lg relative group cursor-pointer"
                        style={{ 
                            background: `linear-gradient(to top, ${theme.accent}, ${theme.accent}60)`,
                        }}
                    >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs text-white bg-black/80 px-2 py-1 rounded">{Math.round(height * 2.5)}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-white/40">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
            </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
        >
            <h4 className="text-white font-semibold">Production by Category</h4>
            {[
                { name: 'Berbere Blend', percentage: 45, volume: '1,102 MT' },
                { name: 'Mitmita Spice', percentage: 25, volume: '612 MT' },
                { name: 'Korerima', percentage: 18, volume: '441 MT' },
                { name: 'Other Spices', percentage: 12, volume: '295 MT' },
            ].map((item, idx) => (
                <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-white/70">{item.name}</span>
                        <span className="text-white">{item.volume}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percentage}%` }}
                            transition={{ delay: 0.5 + idx * 0.1, duration: 0.6 }}
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(to right, ${theme.accent}, ${theme.accent}80)` }}
                        />
                    </div>
                </div>
            ))}
        </motion.div>
    </div>
);

const HarvestingCalendarContent = ({ theme }: { theme: ThemeConfig }) => (
    <div className="space-y-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl flex items-center gap-4"
            style={{ background: theme.accentLight, border: `1px solid ${theme.accent}20` }}
        >
            <div className="p-3 rounded-xl" style={{ background: `${theme.accent}20` }}>
                <Sun className="w-6 h-6" style={{ color: theme.accent }} />
            </div>
            <div className="flex-1">
                <p className="text-white font-semibold">Current Season: Peak Harvest</p>
                <p className="text-white/50 text-sm">October - December • Optimal Quality Period</p>
            </div>
            <Leaf className="w-8 h-8" style={{ color: theme.accent }} />
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
            <div className="grid grid-cols-4 gap-px" style={{ background: 'rgba(255,255,255,0.05)' }}>
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, idx) => {
                    const isHarvest = idx >= 9 || idx <= 1;
                    const isPreparing = idx >= 7 && idx <= 8;
                    return (
                        <motion.div
                            key={month}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 * idx }}
                            className="p-4 text-center relative"
                            style={{ 
                                background: isHarvest 
                                    ? `linear-gradient(135deg, ${theme.accent}30, ${theme.accent}10)` 
                                    : isPreparing 
                                    ? 'rgba(255,255,255,0.05)' 
                                    : 'rgba(0,0,0,0.2)'
                            }}
                        >
                            <p className="text-white/60 text-xs mb-1">{month}</p>
                            <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center ${isHarvest ? '' : 'opacity-30'}`}
                                style={{ background: isHarvest ? theme.accent : 'rgba(255,255,255,0.1)' }}>
                                {isHarvest ? <Leaf className="w-4 h-4 text-white" /> : <CircleDot className="w-4 h-4 text-white/50" />}
                            </div>
                            {isHarvest && (
                                <p className="text-xs mt-1" style={{ color: theme.accent }}>Harvest</p>
                            )}
                            {isPreparing && (
                                <p className="text-xs mt-1 text-white/50">Prepare</p>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
        >
            <h4 className="text-white font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: theme.accent }} />
                Regional Harvest Windows
            </h4>
            {[
                { region: 'Oromia Region', period: 'Oct 1 - Dec 15', status: 'Active', temp: '22-28°C' },
                { region: 'Amhara Region', period: 'Oct 15 - Dec 30', status: 'Active', temp: '20-26°C' },
                { region: 'SNNPR', period: 'Sep 20 - Dec 10', status: 'Active', temp: '24-30°C' },
                { region: 'Tigray Region', period: 'Nov 1 - Jan 15', status: 'Upcoming', temp: '18-24°C' },
            ].map((region, idx) => (
                <div 
                    key={idx}
                    className="flex items-center justify-between p-4 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                    <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4" style={{ color: theme.accent }} />
                        <div>
                            <p className="text-white font-medium">{region.region}</p>
                            <p className="text-white/50 text-sm">{region.period}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-white/50 text-sm">
                            <Thermometer className="w-3 h-3" />
                            {region.temp}
                        </div>
                        <span className="text-xs px-2 py-1 rounded-full" 
                            style={{ 
                                background: region.status === 'Active' ? `${theme.accent}20` : 'rgba(255,255,255,0.1)',
                                color: region.status === 'Active' ? theme.accent : 'rgba(255,255,255,0.5)'
                            }}>
                            {region.status}
                        </span>
                    </div>
                </div>
            ))}
        </motion.div>
    </div>
);

const AnnualExportCapacityContent = ({ theme }: { theme: ThemeConfig }) => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            {[
                { label: 'Export Volume', value: '1,850', unit: 'MT/Year', icon: Package },
                { label: 'Countries Served', value: '32', unit: 'Nations', icon: Globe },
                { label: 'Active Ports', value: '6', unit: 'Locations', icon: Truck },
                { label: 'Partners', value: '48', unit: 'Distributors', icon: Users },
            ].map((stat, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="p-4 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                    <stat.icon className="w-5 h-5 mb-2" style={{ color: theme.accent }} />
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-white/40 text-sm">{stat.unit}</p>
                </motion.div>
            ))}
        </div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
            <div className="p-4 border-b border-white/10">
                <h4 className="text-white font-semibold flex items-center gap-2">
                    <Globe className="w-4 h-4" style={{ color: theme.accent }} />
                    Top Export Destinations
                </h4>
            </div>
            <div className="p-4 space-y-3">
                {[
                    { country: 'United States', flag: '🇺🇸', percentage: 28, volume: '518 MT' },
                    { country: 'Germany', flag: '🇩🇪', percentage: 18, volume: '333 MT' },
                    { country: 'United Kingdom', flag: '🇬🇧', percentage: 15, volume: '278 MT' },
                    { country: 'Saudi Arabia', flag: '🇸🇦', percentage: 12, volume: '222 MT' },
                    { country: 'UAE', flag: '🇦🇪', percentage: 10, volume: '185 MT' },
                    { country: 'Others', flag: '🌍', percentage: 17, volume: '314 MT' },
                ].map((dest, idx) => (
                    <div key={idx} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xl">{dest.flag}</span>
                                <span className="text-white">{dest.country}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-white/50 text-sm">{dest.volume}</span>
                                <span className="text-white font-medium">{dest.percentage}%</span>
                            </div>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${dest.percentage}%` }}
                                transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
                                className="h-full rounded-full"
                                style={{ background: theme.accent }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-2"
        >
            {['Djibouti Port', 'Mombasa', 'Rotterdam', 'Hamburg', 'New York', 'Dubai'].map((port, idx) => (
                <div
                    key={port}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <Truck className="w-3 h-3" style={{ color: theme.accent }} />
                    <span className="text-white/70 text-sm">{port}</span>
                </div>
            ))}
        </motion.div>
    </div>
);

const ProductionFlowChartContent = ({ theme }: { theme: ThemeConfig }) => (
    <div className="space-y-6">
        <div className="relative">
            {[
                { step: 1, title: 'Raw Material Sourcing', desc: 'Direct procurement from certified farmers', icon: Leaf, duration: '1-2 days' },
                { step: 2, title: 'Quality Inspection', desc: 'Initial testing and grading at reception', icon: Microscope, duration: '4-6 hours' },
                { step: 3, title: 'Processing & Cleaning', desc: 'Mechanical cleaning and sorting', icon: Factory, duration: '1 day' },
                { step: 4, title: 'Grinding & Blending', desc: 'Precision milling to specification', icon: Scale, duration: '2-3 hours' },
                { step: 5, title: 'Quality Control', desc: 'Lab testing and certification', icon: FlaskConical, duration: '24 hours' },
                { step: 6, title: 'Packaging', desc: 'Food-grade vacuum sealing', icon: Package, duration: '2-4 hours' },
                { step: 7, title: 'Dispatch', desc: 'Shipping and logistics coordination', icon: Truck, duration: 'Variable' },
            ].map((item, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="relative flex gap-4 pb-6"
                >
                    {idx < 6 && (
                        <div 
                            className="absolute left-6 top-14 w-0.5 h-full"
                            style={{ background: `linear-gradient(to bottom, ${theme.accent}, ${theme.accent}30)` }}
                        />
                    )}
                    
                    <div 
                        className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}80)` }}
                    >
                        <item.icon className="w-5 h-5 text-white" />
                    </div>
                    
                    <div 
                        className="flex-1 p-4 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-white font-semibold">{item.title}</p>
                                <p className="text-white/50 text-sm">{item.desc}</p>
                            </div>
                            <span className="text-xs px-2 py-1 rounded-full" style={{ background: `${theme.accent}20`, color: theme.accent }}>
                                {item.duration}
                            </span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-3 gap-4"
        >
            {[
                { label: 'Total Process Time', value: '3-4 Days' },
                { label: 'Quality Checkpoints', value: '12 Points' },
                { label: 'Yield Rate', value: '92%' },
            ].map((stat, idx) => (
                <div 
                    key={idx}
                    className="text-center p-4 rounded-xl"
                    style={{ background: `${theme.accent}10`, border: `1px solid ${theme.accent}20` }}
                >
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                    <p className="text-white/50 text-xs">{stat.label}</p>
                </div>
            ))}
        </motion.div>
    </div>
);

const ProductionTimelineContent = ({ theme }: { theme: ThemeConfig }) => (
    <div className="space-y-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl flex items-center gap-4"
            style={{ background: theme.accentLight, border: `1px solid ${theme.accent}20` }}
        >
            <div className="p-3 rounded-xl" style={{ background: `${theme.accent}20` }}>
                <Clock className="w-6 h-6" style={{ color: theme.accent }} />
            </div>
            <div className="flex-1">
                <p className="text-white font-semibold">Standard Lead Time</p>
                <p className="text-white/50 text-sm">Order to Delivery: 14-21 Business Days</p>
            </div>
        </motion.div>

        <div className="space-y-4">
            {[
                { phase: 'Order Confirmation', day: 'Day 1', status: 'complete', desc: 'Order review and confirmation' },
                { phase: 'Production Planning', day: 'Day 2-3', status: 'complete', desc: 'Scheduling and resource allocation' },
                { phase: 'Raw Material Prep', day: 'Day 4-5', status: 'active', desc: 'Sourcing and quality verification' },
                { phase: 'Processing', day: 'Day 6-10', status: 'pending', desc: 'Manufacturing and quality control' },
                { phase: 'Packaging', day: 'Day 11-12', status: 'pending', desc: 'Final packaging and labeling' },
                { phase: 'Quality Assurance', day: 'Day 13-14', status: 'pending', desc: 'Final inspection and certification' },
                { phase: 'Shipping', day: 'Day 15-21', status: 'pending', desc: 'Logistics and delivery' },
            ].map((item, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="flex items-center gap-4"
                >
                    <div className="w-24 text-right">
                        <span className="text-sm font-medium" style={{ color: theme.accent }}>{item.day}</span>
                    </div>
                    <div className="relative">
                        <div 
                            className={`w-4 h-4 rounded-full ${item.status === 'complete' ? '' : item.status === 'active' ? 'animate-pulse' : ''}`}
                            style={{ 
                                background: item.status === 'complete' 
                                    ? theme.accent 
                                    : item.status === 'active' 
                                    ? theme.accent 
                                    : 'rgba(255,255,255,0.2)',
                                boxShadow: item.status === 'active' ? `0 0 20px ${theme.accent}` : 'none'
                            }}
                        >
                            {item.status === 'complete' && (
                                <CheckCircle className="w-4 h-4 text-white" />
                            )}
                        </div>
                        {idx < 6 && (
                            <div 
                                className="absolute left-1.5 top-4 w-0.5 h-12"
                                style={{ 
                                    background: item.status === 'complete' 
                                        ? theme.accent 
                                        : 'rgba(255,255,255,0.1)' 
                                }}
                            />
                        )}
                    </div>
                    <div 
                        className="flex-1 p-3 rounded-xl"
                        style={{ 
                            background: item.status === 'active' ? `${theme.accent}15` : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${item.status === 'active' ? `${theme.accent}30` : 'rgba(255,255,255,0.08)'}`
                        }}
                    >
                        <p className="text-white font-medium text-sm">{item.phase}</p>
                        <p className="text-white/50 text-xs">{item.desc}</p>
                    </div>
                </motion.div>
            ))}
        </div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 gap-4"
        >
            <div 
                className="p-4 rounded-xl text-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
                <p className="text-2xl font-bold text-white">98.5%</p>
                <p className="text-white/50 text-sm">On-Time Delivery</p>
            </div>
            <div 
                className="p-4 rounded-xl text-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-white/50 text-sm">Order Tracking</p>
            </div>
        </motion.div>
    </div>
);

const contentComponents: Record<string, React.FC<{ theme: ThemeConfig }>> = {
    'certificate_of_analysis': CertificateOfAnalysisContent,
    'annual_production_data': AnnualProductionDataContent,
    'harvesting_calendar': HarvestingCalendarContent,
    'annual_export_capacity': AnnualExportCapacityContent,
    'production_flow_chart': ProductionFlowChartContent,
    'production_timeline': ProductionTimelineContent,
};

interface DocumentDialogProps {
    document: ProductDocument | null;
    open: boolean;
    onClose: () => void;
}

export default function DocumentDialog({ document, open, onClose }: DocumentDialogProps) {
    if (!document) return null;

    const theme = DOCUMENT_THEMES[document.type] || DOCUMENT_THEMES['certificate_of_analysis'];
    const TypeIcon = theme.icon || FileText;
    const ContentComponent = contentComponents[document.type] || CertificateOfAnalysisContent;

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent 
                className="max-w-2xl max-h-[90vh] overflow-hidden p-0 border-0 bg-transparent shadow-2xl"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="relative rounded-3xl overflow-hidden"
                    style={{
                        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
                        border: '1px solid rgba(255,255,255,0.1)',
                    }}
                >
                    {/* Background pattern */}
                    <div 
                        className="absolute inset-0 opacity-50 pointer-events-none"
                        style={{ background: theme.pattern }}
                    />

                    {/* Header */}
                    <div 
                        className={`relative p-6 pb-16 bg-gradient-to-br ${theme.gradient}`}
                        style={{
                            clipPath: 'polygon(0 0, 100% 0, 100% 75%, 0 100%)',
                        }}
                    >
                        {/* Animated glow */}
                        <motion.div
                            className="absolute inset-0 opacity-30"
                            animate={{
                                background: [
                                    `radial-gradient(circle at 20% 50%, ${theme.glow}, transparent 50%)`,
                                    `radial-gradient(circle at 80% 50%, ${theme.glow}, transparent 50%)`,
                                    `radial-gradient(circle at 20% 50%, ${theme.glow}, transparent 50%)`,
                                ]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                        />

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors z-10"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>

                        {/* Icon */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", delay: 0.1 }}
                            className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"
                            style={{ boxShadow: `0 10px 40px ${theme.glow}` }}
                        >
                            <TypeIcon className="w-8 h-8 text-white" />
                        </motion.div>

                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="text-2xl font-bold text-white mb-1"
                        >
                            {document.title}
                        </motion.h2>

                        {document.subtitle && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-white/80"
                            >
                                {document.subtitle}
                            </motion.p>
                        )}
                    </div>

                    {/* Scrollable Content */}
                    <div 
                        className="relative p-6 -mt-8 max-h-[60vh] overflow-y-auto scrollable-content"
                    >
                        <style>{`
                            .scrollable-content::-webkit-scrollbar {
                                width: 6px;
                            }
                            .scrollable-content::-webkit-scrollbar-track {
                                background: transparent;
                            }
                            .scrollable-content::-webkit-scrollbar-thumb {
                                background: ${theme.accent};
                                border-radius: 3px;
                            }
                        `}</style>
                        
                        <ContentComponent theme={theme} />
                    </div>

                    {/* Footer */}
                    <div 
                        className="relative p-4 border-t border-white/10"
                        style={{ background: 'rgba(0,0,0,0.3)' }}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-white/40 text-xs">
                                <Shield className="w-3 h-3" />
                                <span>Verified Document</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs" style={{ color: theme.accent }}>
                                <Sparkles className="w-3 h-3" />
                                <span>Last Updated: Jan 2025</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </DialogContent>
        </Dialog>
    );
}