import React, { useState, useMemo } from 'react';
import { BOOKINGS, OCCUPANCY_DATA, METRICS, ROI_DATA, Booking } from './constants';
import Header from './components/Header';
import FormulaModal from './components/FormulaModal';
import BookingSourceChart from './components/BookingSourceChart';
import { motion, AnimatePresence } from 'framer-motion';

// Custom formatters
const formatSAR = (value: number) => {
  return `SAR ${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: value % 1 === 0 ? 0 : 2 })}`;
};

const ProgressRing: React.FC<{
  percentage: number;
  size?: number;
  strokeWidth?: number;
  colorClass?: string;
  trailColorClass?: string;
  label?: string;
  sublabel?: string;
  textColorClass?: string;
  sublabelColorClass?: string;
  labelColorClass?: string;
  bgClass?: string;
}> = ({
  percentage,
  size = 140,
  strokeWidth = 12,
  colorClass = "stroke-[#4A2C5A]",
  trailColorClass = "stroke-gray-200",
  label,
  sublabel,
  textColorClass = "text-gray-950",
  sublabelColorClass = "text-gray-600",
  labelColorClass = "text-gray-900",
  bgClass = "bg-white border border-gray-300 shadow-md hover:shadow-lg hover:border-gray-400"
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  
  return (
    <div className={`flex flex-col items-center justify-center p-5 rounded-[2rem] transition-all duration-200 ${bgClass}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background circle */}
          <circle
            className={`fill-none ${trailColorClass}`}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          {/* Animated foreground circle */}
          <motion.circle
            className={`fill-none ${colorClass}`}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            strokeLinecap="round"
          />
        </svg>
        {/* Centered Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${textColorClass}`}>
            {percentage}%
          </span>
          {sublabel && (
            <span className={`text-[10px] font-bold uppercase tracking-wider block mt-0.5 ${sublabelColorClass}`}>
              {sublabel}
            </span>
          )}
        </div>
      </div>
      {label && (
        <span className={`text-xs font-extrabold uppercase tracking-wider mt-3 block text-center font-sans ${labelColorClass}`}>
          {label}
        </span>
      )}
    </div>
  );
};

const ROIGauge: React.FC<{
  value: number;
  max: number;
  label: string;
  colorClass?: string;
  trailColorClass?: string;
  glowColorClass?: string;
}> = ({
  value,
  max,
  label,
  colorClass = "stroke-purple-500",
  trailColorClass = "stroke-gray-800",
  glowColorClass = "#A855F7"
}) => {
  const size = 110;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  // Map value to percentage of max
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className="relative flex flex-col items-center justify-center shrink-0">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Track */}
          <circle
            className={`fill-none ${trailColorClass}`}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          {/* Filling circle with animation */}
          <motion.circle
            className={`fill-none ${colorClass}`}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 4px ${glowColorClass})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl sm:text-2xl font-black text-white font-sans tracking-tight">
            {value.toFixed(2)}x
          </span>
          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } 
  }
};

const App_en: React.FC<{ onToggleLanguage: () => void }> = ({ onToggleLanguage }) => {
  // Filters & State for Bookings Table
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [attributionFilter, setAttributionFilter] = useState<string>('all');
  const [windowFilter, setWindowFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof Booking>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  
  // Custom states for formula modal and ROI lifecycle tab
  const [isFormulaOpen, setIsFormulaOpen] = useState(false);
  const [roiWindow, setRoiWindow] = useState<'30d' | 'last7d' | 'prior7d'>('last7d');
  const [pieWindow, setPieWindow] = useState<'30d' | 'last7d' | 'prior7d'>('30d');

  // Tenant acquisition pie chart data
  const pieChartData = useMemo(() => {
    if (pieWindow === '30d') {
      return [
        { name: 'Performance Marketing', value: 26 },
        { name: 'Word of Mouth', value: 14 },
        { name: 'Bayut', value: 8 },
        { name: 'Google', value: 4 },
        { name: 'Aqar', value: 2 },
        { name: 'Unknown', value: 2 },
        { name: 'Internal/Staff Referral', value: 1 }
      ];
    } else if (pieWindow === 'last7d') {
      return [
        { name: 'Bayut', value: 4 },
        { name: 'Performance Marketing', value: 4 },
        { name: 'Word of Mouth', value: 3 },
        { name: 'Google', value: 1 },
        { name: 'Unknown', value: 1 }
      ];
    } else {
      return [
        { name: 'Word of Mouth', value: 6 },
        { name: 'Bayut', value: 2 },
        { name: 'Performance Marketing', value: 1 },
        { name: 'Internal/Staff Referral', value: 1 }
      ];
    }
  }, [pieWindow]);

  // Non-social media revenue breakdown
  const nonSocialMediaRevenueData = useMemo(() => {
    if (pieWindow === '30d') {
      return [
        { source: 'Word of Mouth', bookings: 14, gross: 142793, share: 18036 },
        { source: 'Bayut', bookings: 8, gross: 133073, share: 24257 },
        { source: 'Google', bookings: 4, gross: 18200, share: 5212 },
        { source: 'Aqar', bookings: 2, gross: 12000, share: 1800 },
        { source: 'Unknown', bookings: 2, gross: 4860, share: 1215 },
        { source: 'Internal/Staff Referral', bookings: 1, gross: 1600, share: 240 },
        { source: 'Total non-ads', bookings: 31, gross: 312526, share: 50761, isTotal: true }
      ];
    } else if (pieWindow === 'last7d') {
      return [
        { source: 'Bayut', bookings: 4, gross: 110008, share: 19151 },
        { source: 'Word of Mouth', bookings: 3, gross: 20422, share: 2622 },
        { source: 'Google', bookings: 1, gross: 6900, share: 2070 },
        { source: 'Unknown', bookings: 1, gross: 260, share: 65 },
        { source: 'Total non-ads', bookings: 9, gross: 137590, share: 23908, isTotal: true }
      ];
    } else {
      return [
        { source: 'Word of Mouth', bookings: 6, gross: 114983, share: 11945 },
        { source: 'Bayut', bookings: 2, gross: 36432, share: 8448 },
        { source: 'Internal/Staff Referral', bookings: 1, gross: 1600, share: 240 },
        { source: 'Total non-ads', bookings: 9, gross: 153015, share: 20633, isTotal: true }
      ];
    }
  }, [pieWindow]);

  // Filter and sort bookings
  const filteredAndSortedBookings = useMemo(() => {
    let result = [...BOOKINGS];

    // Search filter
    if (searchTerm.trim() !== '') {
      const query = searchTerm.toLowerCase();
      result = result.filter(b => 
        b.name.toLowerCase().includes(query) ||
        b.branch.toLowerCase().includes(query) ||
        b.location.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(b => b.status === statusFilter);
    }

    // Attribution filter
    if (attributionFilter !== 'all') {
      if (attributionFilter === 'Performance') {
        result = result.filter(b => b.attribution === 'Performance Marketing');
      } else if (attributionFilter === 'Other') {
        result = result.filter(b => b.attribution !== 'Performance Marketing');
      }
    }

    // Window filter
    if (windowFilter !== 'all') {
      if (windowFilter === 'last7d') {
        result = result.filter(b => b.window === 'last7d');
      } else if (windowFilter === 'prior7d') {
        result = result.filter(b => b.window === 'prior7d');
      } else if (windowFilter === 'older30d') {
        result = result.filter(b => b.window === 'older30d');
      } else if (windowFilter === '30d') {
        result = result.filter(b => b.window === 'last7d' || b.window === 'prior7d' || b.window === 'older30d');
      } else if (windowFilter === 'upcoming') {
        result = result.filter(b => b.window === 'upcoming');
      }
    }

    // Sorting
    result.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = (bValue as string).toLowerCase();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [searchTerm, statusFilter, attributionFilter, windowFilter, sortField, sortDirection]);

  const toggleSort = (field: keyof Booking) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const roiWindowDetails = useMemo(() => {
    if (roiWindow === '30d') {
      return {
        title: '30-Day Period',
        dates: '19 Jun – 19 Jul',
        spendBase: ROI_DATA.last30d.adSpend + ROI_DATA.last30d.contentCreation,
        cashRoi: ROI_DATA.last30d.roiCashAdsAndContent,
        ltvRoi: ROI_DATA.last30d.roiLtvAdsAndContent,
        perfCash: METRICS.last30d.perfCash,
        perfLtv: METRICS.last30d.perfLtv,
        cashCalc: `Calculation: SAR ${METRICS.last30d.perfCash.toLocaleString()} Cash ÷ SAR ${(ROI_DATA.last30d.adSpend + ROI_DATA.last30d.contentCreation).toLocaleString()} Spend`,
        ltvCalc: `Calculation: SAR ${METRICS.last30d.perfLtv.toLocaleString()} LTV ÷ SAR ${(ROI_DATA.last30d.adSpend + ROI_DATA.last30d.contentCreation).toLocaleString()} Spend`,
        cashText: `For every 1 SAR spent on total marketing (media + content overhead), ${ROI_DATA.last30d.roiCashAdsAndContent.toFixed(2)} SAR in cash was collected (management fee share).`,
        ltvText: `For every 1 SAR spent on total marketing, ${ROI_DATA.last30d.roiLtvAdsAndContent.toFixed(2)} SAR in future contracted Lifetime Value (LTV) was secured.`
      };
    } else if (roiWindow === 'last7d') {
      return {
        title: 'Last 7 Days (This Week)',
        dates: '12 – 19 Jul',
        spendBase: ROI_DATA.last7d.adSpend + ROI_DATA.last7d.contentCreation,
        cashRoi: ROI_DATA.last7d.roiCashAdsAndContent,
        ltvRoi: ROI_DATA.last7d.roiLtvAdsAndContent,
        perfCash: METRICS.last7d.perfCash,
        perfLtv: METRICS.last7d.perfLtv,
        cashCalc: `Calculation: SAR ${METRICS.last7d.perfCash.toLocaleString()} Cash ÷ SAR ${(ROI_DATA.last7d.adSpend + ROI_DATA.last7d.contentCreation).toLocaleString()} Spend`,
        ltvCalc: `Calculation: SAR ${METRICS.last7d.perfLtv.toLocaleString()} LTV ÷ SAR ${(ROI_DATA.last7d.adSpend + ROI_DATA.last7d.contentCreation).toLocaleString()} Spend`,
        cashText: `For every 1 SAR spent on total marketing (media + content overhead), ${ROI_DATA.last7d.roiCashAdsAndContent.toFixed(2)} SAR in cash was collected (management fee share).`,
        ltvText: `For every 1 SAR spent on total marketing, ${ROI_DATA.last7d.roiLtvAdsAndContent.toFixed(2)} SAR in future contracted Lifetime Value (LTV) was secured.`
      };
    } else {
      return {
        title: 'Prior 7 Days (Previous Week)',
        dates: '6 – 12 Jul',
        spendBase: ROI_DATA.prior7d.adSpend + ROI_DATA.prior7d.contentCreation,
        cashRoi: ROI_DATA.prior7d.roiCashAdsAndContent,
        ltvRoi: ROI_DATA.prior7d.roiLtvAdsAndContent,
        perfCash: METRICS.prior7d.perfCash,
        perfLtv: METRICS.prior7d.perfLtv,
        cashCalc: `Calculation: SAR ${METRICS.prior7d.perfCash.toLocaleString()} Cash ÷ SAR ${(ROI_DATA.prior7d.adSpend + ROI_DATA.prior7d.contentCreation).toLocaleString()} Spend`,
        ltvCalc: `Calculation: SAR ${METRICS.prior7d.perfLtv.toLocaleString()} LTV ÷ SAR ${(ROI_DATA.prior7d.adSpend + ROI_DATA.prior7d.contentCreation).toLocaleString()} Spend`,
        cashText: `For every 1 SAR spent on total marketing (media + content overhead), ${ROI_DATA.prior7d.roiCashAdsAndContent.toFixed(2)} SAR in cash was collected (management fee share).`,
        ltvText: `For every 1 SAR spent on total marketing, ${ROI_DATA.prior7d.roiLtvAdsAndContent.toFixed(2)} SAR in future contracted Lifetime Value (LTV) was secured.`
      };
    }
  }, [roiWindow]);

  return (
    <div className="min-h-screen pb-20 selection:bg-[#4A2C5A] selection:text-white bg-white font-sans antialiased text-gray-900">
      <Header onToggleLanguage={onToggleLanguage} onShowFormulas={() => setIsFormulaOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title / Badges block */}
        <div className="mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <span className="text-xs sm:text-sm font-bold tracking-widest text-[#4A2C5A] uppercase bg-[#4A2C5A]/10 px-3.5 py-1 rounded-full">
                Marketing Analytics & Growth Dashboard
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-950 tracking-tight mt-3 font-serif">
                Mathwaa Executive <span className="text-[#4A2C5A]">Marketing Report</span>
              </h1>
              <p className="text-sm sm:text-base text-gray-500 font-medium mt-2">
                Report Date: <strong className="text-gray-900">19 July 2026</strong> · Revenue is on a cash-collected basis (one month of Mathwaa's fee share); future contracted value shown separately as LTV.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-gray-700 font-mono uppercase tracking-wider">
                Audited & Approved
              </span>
            </div>
          </motion.div>
        </div>

        {/* SECTION 1: HERO (triple-window KPI cards, three columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 sm:mb-12">
          
          {/* Last 30 Days (13 Jun–12 Jul) Column */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-[#0F0716] border border-[#4A2C5A]/50 shadow-2xl rounded-[2rem] p-6 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4A2C5A]/15 blur-3xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
            
            <div>
              <div className="flex items-center justify-between mb-5 border-b border-[#4A2C5A]/25 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
                  Last 30 Days
                </h3>
                <span className="text-[10px] font-bold text-purple-200 bg-[#4A2C5A]/40 px-2 py-0.5 rounded font-mono border border-[#4A2C5A]/30">19 Jun – 19 Jul</span>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-[#190C24] rounded-xl border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 transition-colors">
                  <span className="text-[9px] text-purple-300 font-extrabold uppercase tracking-wider block">Total Cash Collected</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 block">
                    {formatSAR(METRICS.last30d.totalCash)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium block mt-0.5">({METRICS.last30d.bookingsCount} Bookings · {METRICS.last30d.cancelledCount} Unpaid)</span>
                </div>

                <div className="p-3 bg-[#190C24] rounded-xl border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 transition-colors">
                  <span className="text-[9px] text-purple-300 font-extrabold uppercase tracking-wider block">Performance Cash</span>
                  <span className="text-xl sm:text-2xl font-black text-[#D8B4FE] font-mono mt-0.5 block">
                    {formatSAR(METRICS.last30d.perfCash)}
                  </span>
                  <span className="text-[9px] text-purple-200 font-bold block mt-0.5">
                    Share: {METRICS.last30d.perfCashPct}% of total
                  </span>
                </div>

                <div className="p-3 bg-[#190C24] rounded-xl border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 transition-colors">
                  <span className="text-[9px] text-purple-300 font-extrabold uppercase tracking-wider block">Performance LTV</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 block">
                    {formatSAR(METRICS.last30d.perfLtv)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium block mt-0.5">LTV ROI: {ROI_DATA.last30d.roiLtvAdsOnly}x</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setIsFormulaOpen(true)}
              className="mt-4 p-3 bg-[#4A2C5A]/20 rounded-xl border border-[#4A2C5A]/40 hover:bg-[#4A2C5A]/30 transition-colors cursor-pointer relative group/roi"
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] text-[#E9D5FF] font-extrabold uppercase tracking-wider block">Cash ROI (Ads Only)</span>
                <span className="text-[8px] text-[#A855F7] bg-white/10 px-1.5 py-0.5 rounded uppercase font-bold">Formula</span>
              </div>
              <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-0.5 block">
                {ROI_DATA.last30d.roiCashAdsOnly}×
              </span>
              <span className="text-[9px] text-purple-200 font-semibold block mt-0.5 leading-normal">
                Spend: <strong className="text-white">{formatSAR(ROI_DATA.last30d.adSpend)}</strong>
              </span>
            </div>
          </motion.div>

          {/* Last 7 Days (5–12 Jul) Column */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="bg-[#0E0B16] border border-amber-500/40 shadow-2xl rounded-[2rem] p-6 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
            
            <div>
              <div className="flex items-center justify-between mb-5 border-b border-amber-500/20 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  Last 7 Days (This Week)
                </h3>
                <span className="text-[10px] font-bold text-amber-300 bg-amber-950/40 px-2 py-0.5 rounded font-mono border border-amber-500/30">12 – 19 Jul</span>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-[#241320] rounded-xl border border-amber-500/20 hover:border-amber-500/40 transition-colors">
                  <span className="text-[9px] text-amber-200 font-extrabold uppercase tracking-wider block">Total Cash Collected</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 block">
                    {formatSAR(METRICS.last7d.totalCash)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium block mt-0.5">({METRICS.last7d.bookingsCount} Bookings · {METRICS.last7d.cancelledCount} Unpaid)</span>
                </div>

                <div className="p-3 bg-[#241320] rounded-xl border border-amber-500/20 hover:border-amber-500/40 transition-colors">
                  <span className="text-[9px] text-amber-400 font-extrabold uppercase tracking-wider block">Performance Cash</span>
                  <span className="text-xl sm:text-2xl font-black text-amber-300 font-mono mt-0.5 block">
                    {formatSAR(METRICS.last7d.perfCash)}
                  </span>
                  <span className="text-[9px] text-amber-200 font-bold block mt-0.5">
                    Share: {METRICS.last7d.perfCashPct}% of total
                  </span>
                </div>

                <div className="p-3 bg-[#241320] rounded-xl border border-amber-500/20 hover:border-amber-500/40 transition-colors">
                  <span className="text-[9px] text-amber-200 font-extrabold uppercase tracking-wider block">Performance LTV</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 block">
                    {formatSAR(METRICS.last7d.perfLtv)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium block mt-0.5">LTV ROI: {ROI_DATA.last7d.roiLtvAdsOnly}x</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setIsFormulaOpen(true)}
              className="mt-4 p-3 bg-amber-950/40 rounded-xl border border-amber-500/40 hover:bg-amber-950/60 transition-colors cursor-pointer relative group/roi"
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] text-amber-300 font-extrabold uppercase tracking-wider block">Cash ROI (Ads Only)</span>
                <span className="text-[8px] text-amber-400 bg-white/10 px-1.5 py-0.5 rounded uppercase font-bold">Formula</span>
              </div>
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-mono mt-0.5 block">
                {ROI_DATA.last7d.roiCashAdsOnly}×
              </span>
              <span className="text-[9px] text-amber-200 font-semibold block mt-0.5 leading-normal">
                Spend: <strong className="text-white">{formatSAR(ROI_DATA.last7d.adSpend)}</strong>
              </span>
            </div>
          </motion.div>

          {/* Prior 7 Days (29 Jun–5 Jul) Column */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="bg-[#0B1215] border border-blue-500/40 shadow-2xl rounded-[2rem] p-6 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
            
            <div>
              <div className="flex items-center justify-between mb-5 border-b border-blue-500/20 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  Prior Week (Week Before)
                </h3>
                <span className="text-[10px] font-bold text-blue-300 bg-blue-950/40 px-2 py-0.5 rounded font-mono border border-blue-500/30">6 – 12 Jul</span>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-[#131F24] rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-colors">
                  <span className="text-[9px] text-blue-200 font-extrabold uppercase tracking-wider block">Total Cash Collected</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 block">
                    {formatSAR(METRICS.prior7d.totalCash)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium block mt-0.5">({METRICS.prior7d.bookingsCount} Bookings · {METRICS.prior7d.cancelledCount} Unpaid)</span>
                </div>

                <div className="p-3 bg-[#131F24] rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-colors">
                  <span className="text-[9px] text-blue-400 font-extrabold uppercase tracking-wider block">Performance Cash</span>
                  <span className="text-xl sm:text-2xl font-black text-blue-300 font-mono mt-0.5 block">
                    {formatSAR(METRICS.prior7d.perfCash)}
                  </span>
                  <span className="text-[9px] text-blue-200 font-bold block mt-0.5">
                    Share: {METRICS.prior7d.perfCashPct}% of total
                  </span>
                </div>

                <div className="p-3 bg-[#131F24] rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-colors">
                  <span className="text-[9px] text-blue-200 font-extrabold uppercase tracking-wider block">Performance LTV</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5 block">
                    {formatSAR(METRICS.prior7d.perfLtv)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium block mt-0.5">LTV ROI: {ROI_DATA.prior7d.roiLtvAdsOnly}x</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setIsFormulaOpen(true)}
              className="mt-4 p-3 bg-blue-950/40 rounded-xl border border-blue-500/40 hover:bg-blue-950/60 transition-colors cursor-pointer relative group/roi"
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] text-blue-300 font-extrabold uppercase tracking-wider block">Cash ROI (Ads Only)</span>
                <span className="text-[8px] text-blue-400 bg-white/10 px-1.5 py-0.5 rounded uppercase font-bold">Formula</span>
              </div>
              <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-0.5 block">
                {ROI_DATA.prior7d.roiCashAdsOnly}×
              </span>
              <span className="text-[9px] text-blue-200 font-semibold block mt-0.5 leading-normal">
                Spend: <strong className="text-white">{formatSAR(ROI_DATA.prior7d.adSpend)}</strong>
              </span>
            </div>
          </motion.div>
        </div>

        {/* SECTION 4B — LIFECYCLE ROI */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-[#0E0B16] border border-[#4A2C5A]/50 shadow-2xl rounded-[2rem] p-6 sm:p-8 mb-10 sm:mb-12 text-white relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-gray-800 pb-4 relative z-10">
            <div>
              <h2 className="text-2xl font-bold text-white font-serif">Lifecycle ROI Analysis</h2>
              <p className="text-xs sm:text-sm text-purple-200 font-medium mt-1">Comparing cash collected vs total contracted lifecycle value relative to marketing investments</p>
            </div>
            {/* Window toggle */}
            <div className="flex bg-[#190C24] p-1 rounded-full border border-purple-500/20 self-start shrink-0 font-sans">
              <button 
                onClick={() => setRoiWindow('30d')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${roiWindow === '30d' ? 'bg-[#4A2C5A] text-white shadow-md' : 'text-purple-300 hover:text-white'}`}
              >
                30 Days
              </button>
              <button 
                onClick={() => setRoiWindow('last7d')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${roiWindow === 'last7d' ? 'bg-[#4A2C5A] text-white shadow-md' : 'text-purple-300 hover:text-white'}`}
              >
                Last 7 Days
              </button>
              <button 
                onClick={() => setRoiWindow('prior7d')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${roiWindow === 'prior7d' ? 'bg-blue-600 text-white shadow-md' : 'text-purple-300 hover:text-white'}`}
              >
                Prior 7 Days
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {/* Card 1: Cash Collected ROI */}
            <div className="bg-[#190C24] border border-[#4A2C5A]/30 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 justify-between hover:border-[#4A2C5A]/60 transition-colors">
              <div className="space-y-3 flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-[9px] font-extrabold uppercase bg-purple-950/80 border border-purple-500/30 text-[#D8B4FE] px-2 py-0.5 rounded-full">
                    CASH RETURN
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 font-mono">
                    Spend Base: {formatSAR(roiWindowDetails.spendBase)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {roiWindowDetails.title} Cash ROI
                </h3>
                <p className="text-xs sm:text-sm text-purple-200 leading-relaxed font-medium">
                  {roiWindowDetails.cashText}
                </p>
                <div className="bg-[#0F0716] rounded-xl px-3.5 py-1.5 border border-purple-950 text-[11px] font-mono text-[#D8B4FE] inline-block">
                  {roiWindowDetails.cashCalc}
                </div>
              </div>
              <ROIGauge 
                value={roiWindowDetails.cashRoi} 
                max={3} 
                label="CASH ROI" 
                colorClass="stroke-purple-500" 
                glowColorClass="#A855F7" 
              />
            </div>

            {/* Card 2: Contract LTV ROI */}
            <div className="bg-[#190C24] border border-[#4A2C5A]/30 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 justify-between hover:border-[#4A2C5A]/60 transition-colors">
              <div className="space-y-3 flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-[9px] font-extrabold uppercase bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                    LIFECYCLE LTV
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 font-mono">
                    Spend Base: {formatSAR(roiWindowDetails.spendBase)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {roiWindowDetails.title} LTV ROI
                </h3>
                <p className="text-xs sm:text-sm text-purple-200 leading-relaxed font-medium">
                  {roiWindowDetails.ltvText}
                </p>
                <div className="bg-[#0F0716] rounded-xl px-3.5 py-1.5 border border-purple-950 text-[11px] font-mono text-emerald-400 inline-block">
                  {roiWindowDetails.ltvCalc}
                </div>
              </div>
              <ROIGauge 
                value={roiWindowDetails.ltvRoi} 
                max={10} 
                label="LTV ROI" 
                colorClass="stroke-emerald-400" 
                glowColorClass="#34D399" 
              />
            </div>
          </div>
        </motion.div>

        {/* SECTION 2 — REVENUE: PERFORMANCE vs OTHER */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-[#0E0B16] border border-[#4A2C5A]/50 shadow-2xl rounded-[2rem] p-6 sm:p-8 mb-10 sm:mb-12 text-white relative overflow-hidden group"
        >
          {/* Decorative background blob */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="mb-6 relative z-10">
            <h2 className="text-2xl font-bold text-white font-serif">Acquisition Breakdown: Performance Marketing vs Other</h2>
            <p className="text-xs sm:text-sm text-purple-200 font-medium mt-1">Comparison of paid social attribution and other channels across the three windows</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* High-contrast Ring Circles breakdown */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-2">
              <ProgressRing 
                percentage={METRICS.last30d.perfCashPct} 
                label="30-Day Performance" 
                sublabel="Of Total Cash" 
                colorClass="stroke-[#A855F7]"
                trailColorClass="stroke-purple-950"
                bgClass="bg-[#190C24] border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 text-white"
                textColorClass="text-white"
                labelColorClass="text-purple-100 font-serif"
                sublabelColorClass="text-purple-300"
              />
              <ProgressRing 
                percentage={METRICS.last7d.perfCashPct} 
                label="Last 7-Day Performance" 
                sublabel="Of Total Cash" 
                colorClass="stroke-amber-500"
                trailColorClass="stroke-purple-950"
                bgClass="bg-[#190C24] border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 text-white"
                textColorClass="text-white"
                labelColorClass="text-purple-100 font-serif"
                sublabelColorClass="text-purple-300"
              />
              <ProgressRing 
                percentage={METRICS.prior7d.perfCashPct} 
                label="Prior 7-Day Performance" 
                sublabel="Of Total Cash" 
                colorClass="stroke-blue-400"
                trailColorClass="stroke-purple-950"
                bgClass="bg-[#190C24] border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 text-white"
                textColorClass="text-white"
                labelColorClass="text-purple-100 font-serif"
                sublabelColorClass="text-purple-300"
              />
            </div>

            {/* Structured Table */}
            <div className="lg:col-span-7 overflow-x-auto rounded-2xl border border-[#4A2C5A]/30 bg-[#190C24] shadow-sm">
              <table className="min-w-full divide-y divide-[#4A2C5A]/30 text-left text-xs sm:text-sm">
                <thead className="bg-[#4A2C5A]/20">
                  <tr>
                    <th className="py-3.5 px-4 font-extrabold text-purple-100">Metric</th>
                    <th className="py-3.5 px-4 text-right font-extrabold text-[#D8B4FE]">Last 30 days</th>
                    <th className="py-3.5 px-4 text-right font-extrabold text-amber-300">Last 7 days</th>
                    <th className="py-3.5 px-4 text-right font-extrabold text-blue-300">Prior 7 days</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#4A2C5A]/20 font-semibold text-purple-200">
                  <tr className="hover:bg-[#251235]/40 transition-colors">
                    <td className="py-3 px-4 font-normal text-purple-200">Performance Marketing Cash</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last30d.perfCash)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last7d.perfCash)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.prior7d.perfCash)}</td>
                  </tr>
                  <tr className="hover:bg-[#251235]/40 transition-colors">
                    <td className="py-3 px-4 font-normal text-purple-200">Other-source Cash</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last30d.otherCash)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last7d.otherCash)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.prior7d.otherCash)}</td>
                  </tr>
                  <tr className="bg-[#4A2C5A]/20 font-bold text-white">
                    <td className="py-3.5 px-4 font-extrabold">Total Cash</td>
                    <td className="py-3.5 px-4 text-right font-mono text-[#D8B4FE] font-black">{formatSAR(METRICS.last30d.totalCash)}</td>
                    <td className="py-3.5 px-4 text-right font-mono text-amber-300 font-black">{formatSAR(METRICS.last7d.totalCash)}</td>
                    <td className="py-3.5 px-4 text-right font-mono text-blue-300 font-black">{formatSAR(METRICS.prior7d.totalCash)}</td>
                  </tr>
                  <tr className="hover:bg-[#251235]/40 transition-colors">
                    <td className="py-3 px-4 font-normal text-purple-200">Performance Marketing % of cash</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{METRICS.last30d.perfCashPct}%</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{METRICS.last7d.perfCashPct}%</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{METRICS.prior7d.perfCashPct}%</td>
                  </tr>
                  <tr className="hover:bg-[#251235]/40 transition-colors">
                    <td className="py-3 px-4 font-normal text-purple-200">Performance Marketing LTV</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last30d.perfLtv)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last7d.perfLtv)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.prior7d.perfLtv)}</td>
                  </tr>
                  <tr className="hover:bg-[#251235]/40 transition-colors">
                    <td className="py-3 px-4 font-normal text-purple-200">Other-source LTV</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last30d.otherLtv)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.last7d.otherLtv)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatSAR(METRICS.prior7d.otherLtv)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Channels Chart inside Section 2 */}
          <div className="mt-8 pt-8 border-t border-[#4A2C5A]/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h4 className="text-base font-bold text-white font-serif">Tenant Acquisition Channels Breakdown</h4>
                <p className="text-xs text-purple-300 font-medium mt-0.5">Filter booking sources by time period to examine absolute contributions</p>
              </div>
              <div className="flex bg-[#190C24] p-1 rounded-full border border-[#4A2C5A]/30 font-sans self-start sm:self-auto shrink-0">
                <button 
                  onClick={() => setPieWindow('30d')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${pieWindow === '30d' ? 'bg-[#4A2C5A] text-white shadow-md' : 'text-purple-300 hover:text-white'}`}
                >
                  30 Days
                </button>
                <button 
                  onClick={() => setPieWindow('last7d')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${pieWindow === 'last7d' ? 'bg-[#4A2C5A] text-white shadow-md' : 'text-purple-300 hover:text-white'}`}
                >
                  Last 7 Days
                </button>
                <button 
                  onClick={() => setPieWindow('prior7d')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${pieWindow === 'prior7d' ? 'bg-blue-600 text-white shadow-md' : 'text-[#D8B4FE] hover:text-white'}`}
                >
                  Prior Days
                </button>
              </div>
            </div>
            
            <BookingSourceChart data={pieChartData} />

            {/* Non-Social Media Revenue Details Table */}
            <div className="mt-8 pt-8 border-t border-[#4A2C5A]/30">
              <div className="mb-4">
                <h4 className="text-base font-bold text-white font-serif">Non-Social Media Revenue Breakdown ({pieWindow === '30d' ? '30 Days' : pieWindow === 'last7d' ? 'Last 7 Days' : 'Prior Days'})</h4>
                <p className="text-xs text-purple-300 font-medium mt-0.5">Detailed breakdown of bookings, gross revenues, and Mathwaa shares for other channels</p>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-[#4A2C5A]/30 bg-[#190C24] shadow-sm">
                <table className="min-w-full divide-y divide-[#4A2C5A]/30 text-left text-xs sm:text-sm">
                  <thead className="bg-[#4A2C5A]/20">
                    <tr>
                      <th className="py-3 px-4 font-extrabold text-purple-100">Channel / Source</th>
                      <th className="py-3 px-4 text-center font-extrabold text-purple-100">Bookings</th>
                      <th className="py-3 px-4 text-right font-extrabold text-[#D8B4FE]">Gross Revenue</th>
                      <th className="py-3 px-4 text-right font-extrabold text-emerald-400">Mathwaa Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#4A2C5A]/20 font-semibold text-purple-200">
                    {nonSocialMediaRevenueData.map((item, idx) => (
                      <tr 
                        key={idx} 
                        className={`transition-colors ${item.isTotal ? 'bg-[#4A2C5A]/30 font-black text-white' : 'hover:bg-[#251235]/40'}`}
                      >
                        <td className={`py-3 px-4 ${item.isTotal ? 'font-black text-white' : 'font-normal'}`}>
                          {item.source}
                        </td>
                        <td className="py-3 px-4 text-center font-mono">
                          {item.bookings}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {formatSAR(item.gross)}
                        </td>
                        <td className={`py-3 px-4 text-right font-mono ${item.isTotal ? 'text-emerald-300 font-black' : 'text-white'}`}>
                          {formatSAR(item.share)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* DEFINITIONS NOTE */}
          <div className="mt-6 p-4 bg-[#190C24] rounded-xl border border-[#4A2C5A]/30 text-[11px] sm:text-xs text-purple-200 leading-relaxed">
            <strong className="text-[#D8B4FE] uppercase tracking-wider block mb-1">Channel Definitions Note:</strong>
            <p>
              <strong className="text-white">Other Channels:</strong> All organic channels, including word-of-mouth from friends without social platforms, existing or former tenants, direct referrals, property portals (Bayut or Aqar), and organic search engines (Google, general internet search).
            </p>
          </div>
        </motion.div>

        {/* SECTION 4 — MARKETING ROI */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-[#0F0716] border border-[#4A2C5A]/50 shadow-2xl rounded-[2rem] p-6 sm:p-8 mb-10 sm:mb-12 text-white relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#4A2C5A]/15 blur-3xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
          
          <div className="mb-6 relative z-10">
            <h2 className="text-2xl font-bold text-white font-serif">Marketing Campaign Spend & ROI</h2>
            <p className="text-xs sm:text-sm text-purple-300 font-medium mt-1">Audited campaign media costs mapped to collected cash and contract values</p>
          </div>

          {/* Spend detail boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6 relative z-10">
            <div className="p-4 bg-[#190C24] rounded-2xl border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 transition-all duration-200">
              <span className="text-[10px] text-purple-300 font-extrabold uppercase block">30-day Media Spend</span>
              <span className="text-xl font-bold text-white block font-mono mt-1">
                {formatSAR(ROI_DATA.last30d.adSpend)}
              </span>
              <span className="text-[9px] text-gray-400 block mt-1 font-mono">
                TikTok: {formatSAR(ROI_DATA.last30d.tiktokSpend)} | Meta: {formatSAR(ROI_DATA.last30d.metaSpend)}
              </span>
            </div>

            <div className="p-4 bg-[#190C24] rounded-2xl border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 transition-all duration-200">
              <span className="text-[10px] text-purple-300 font-extrabold uppercase block">30-day Content Creation</span>
              <span className="text-xl font-bold text-white block font-mono mt-1">
                {formatSAR(ROI_DATA.last30d.contentCreation)}
              </span>
              <span className="text-[9px] text-gray-400 block mt-1 font-sans">Content production, 13 Jul</span>
            </div>

            <div className="p-4 bg-[#190C24] rounded-2xl border border-[#4A2C5A]/30 hover:border-[#4A2C5A]/50 transition-all duration-200">
              <span className="text-[10px] text-purple-300 font-extrabold uppercase block">7-day Media Spend</span>
              <span className="text-xl font-bold text-white block font-mono mt-1">
                {formatSAR(ROI_DATA.last7d.adSpend)}
              </span>
              <span className="text-[9px] text-gray-400 block mt-1 font-mono">
                TikTok: {formatSAR(ROI_DATA.last7d.tiktokSpend)} | Meta: {formatSAR(ROI_DATA.last7d.metaSpend)}
              </span>
            </div>

            <div className="p-4 bg-[#241320] rounded-2xl border border-amber-500/20 hover:border-amber-500/40 transition-all duration-200">
              <span className="text-[10px] text-amber-300 font-extrabold uppercase block">7-day Content Creation</span>
              <span className="text-xl font-bold text-amber-400 block mt-1 font-mono">
                {formatSAR(ROI_DATA.last7d.contentCreation)}
              </span>
              <span className="text-[9px] text-amber-500 block mt-1 font-sans">Content production, 13 Jul</span>
            </div>
          </div>

          {/* Comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-[#4A2C5A]/30 relative z-10 bg-[#0F0716]">
            <table className="min-w-full divide-y divide-[#4A2C5A]/30 text-left text-xs sm:text-sm">
              <thead className="bg-[#190C24] text-purple-300">
                <tr>
                  <th className="py-3.5 px-4 font-bold text-purple-200">Financial Ratio Model</th>
                  <th className="py-3.5 px-4 text-right font-bold text-[#D8B4FE]">Last 30 days</th>
                  <th className="py-3.5 px-4 text-right font-bold text-amber-400">Last 7 days</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4A2C5A]/20 font-semibold text-purple-100">
                <tr className="hover:bg-[#190C24]/40">
                  <td className="py-3.5 px-4">Ad Spend (TikTok + Meta)</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{formatSAR(ROI_DATA.last30d.adSpend)}</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{formatSAR(ROI_DATA.last7d.adSpend)}</td>
                </tr>
                <tr className="hover:bg-[#190C24]/40">
                  <td className="py-3.5 px-4">Content Creation</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{formatSAR(ROI_DATA.last30d.contentCreation)}</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{formatSAR(ROI_DATA.last7d.contentCreation)}</td>
                </tr>
                <tr className="hover:bg-[#4A2C5A]/30 bg-[#4A2C5A]/10">
                  <td className="py-3.5 px-4 font-bold text-[#E9D5FF]">ROI on cash (ads only)</td>
                  <td className="py-3.5 px-4 text-right font-mono text-emerald-400 font-extrabold">{ROI_DATA.last30d.roiCashAdsOnly}× <span className="text-xs font-normal text-purple-300">(+41%)</span></td>
                  <td className="py-3.5 px-4 text-right font-mono text-amber-400 font-extrabold">{ROI_DATA.last7d.roiCashAdsOnly}× <span className="text-xs font-normal text-amber-300">(+155%)</span></td>
                </tr>
                <tr className="hover:bg-[#190C24]/40">
                  <td className="py-3.5 px-4">ROI on cash (ads + content)</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{ROI_DATA.last30d.roiCashAdsAndContent}× <span className="text-xs font-normal text-purple-300">(+37%)</span></td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{ROI_DATA.last7d.roiCashAdsAndContent}× <span className="text-xs font-normal text-amber-300">(+155%)</span></td>
                </tr>
                <tr className="hover:bg-[#10B981]/20 bg-[#10B981]/5">
                  <td className="py-3.5 px-4 font-bold text-emerald-300">ROI on LTV (ads only)</td>
                  <td className="py-3.5 px-4 text-right font-mono text-emerald-400 font-extrabold">{ROI_DATA.last30d.roiLtvAdsOnly}×</td>
                  <td className="py-3.5 px-4 text-right font-mono text-emerald-400 font-extrabold">{ROI_DATA.last7d.roiLtvAdsOnly}×</td>
                </tr>
                <tr className="hover:bg-[#190C24]/40">
                  <td className="py-3.5 px-4">ROI on LTV (ads + content)</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{ROI_DATA.last30d.roiLtvAdsAndContent}×</td>
                  <td className="py-3.5 px-4 text-right font-mono text-white">{ROI_DATA.last7d.roiLtvAdsAndContent}×</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 bg-[#190C24]/60 rounded-xl border border-[#4A2C5A]/20 text-xs text-purple-300 leading-relaxed italic relative z-10">
            &ldquo;<strong>ROI methodology constraint:</strong> ROI calculations are strictly formulated against <strong>Mathwaa's net management fee share</strong>, not the gross building rent. Cash ROI evaluates collected liquid capital, whereas LTV ROI factors future verified contractual obligations across the full duration of leases.&rdquo;
          </div>
        </motion.div>

        {/* SECTION 3 — OCCUPANCY CONTRIBUTION FROM PERFORMANCE MARKETING */}
        <motion.div 
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-[#0F0716] border border-[#4A2C5A]/50 shadow-2xl rounded-[2rem] p-6 sm:p-8 mb-10 sm:mb-12 text-white relative overflow-hidden group text-left"
          id="occupancy-contribution"
        >
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#4A2C5A]/15 blur-3xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
          
          <div className="mb-6 relative z-10">
            <h2 className="text-2xl font-bold text-white font-serif">Occupancy Capacity Contribution</h2>
            <p className="text-xs sm:text-sm text-purple-300 font-medium mt-1">Performance-marketing bookings as a share of total building units (Last 30 Days)</p>
          </div>

          {/* Ring Graph Grid representation */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
            {OCCUPANCY_DATA.map((item, index) => {
              const size = 84;
              const strokeWidth = 7;
              const radius = (size - strokeWidth) / 2;
              const circumference = radius * 2 * Math.PI;
              const percentage = Math.min(item.pct, 100);

              return (
                <div key={index} className="bg-[#190C24] border border-[#4A2C5A]/30 rounded-2xl p-4 flex flex-col items-center justify-between text-center hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-all duration-300 shadow-md group/ring h-full">
                  <div className="mb-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[#4A2C5A]/30 text-purple-200 border border-purple-500/20 rounded-md inline-block">
                      {item.branch}
                    </span>
                    <span className="text-xs font-bold text-white block mt-1 truncate max-w-[110px]">{item.location}</span>
                  </div>
                  
                  {/* Ring SVG */}
                  <div className="relative my-2 shrink-0" style={{ width: size, height: size }}>
                    <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
                      <circle
                        className="fill-none stroke-purple-950/80"
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        strokeWidth={strokeWidth}
                      />
                      <motion.circle
                        className="fill-none stroke-purple-400"
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        strokeLinecap="round"
                        style={{ filter: "drop-shadow(0 0 6px rgba(168, 85, 247, 0.9))" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-center">
                      <span className="text-xs font-black text-white font-mono style={{ filter: 'drop-shadow(0 0 4px rgba(168, 85, 247, 0.4))' }}">
                        {item.pct.toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <div className="text-[9px] text-purple-300 font-bold mt-2">
                    {item.perfBookings} / {item.units} Units
                  </div>
                </div>
              );
            })}
          </div>

          {/* Occupancy Bullet Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#4A2C5A]/20 relative z-10">
            <div className="p-4 bg-[#190C24] rounded-xl border border-[#4A2C5A]/30 shadow-md">
              <span className="text-[11px] font-extrabold text-[#D8B4FE] block uppercase tracking-wider">Highest Contribution %</span>
              <p className="text-xs text-purple-200 mt-1 leading-relaxed">
                A tie between <strong>Al Aarid branch 4</strong> and <strong>Al Nakhil branch 39</strong>, both at <strong>50.0%</strong> of their total capacity filled by performance marketing this month.
              </p>
            </div>
            <div className="p-4 bg-[#190C24] rounded-xl border border-[#4A2C5A]/30 shadow-md">
              <span className="text-[11px] font-extrabold text-[#D8B4FE] block uppercase tracking-wider">Largest Absolute Fill</span>
              <p className="text-xs text-purple-200 mt-1 leading-relaxed">
                <strong>Al Sulaimaniyah branch 38</strong>, where <strong>8 units</strong> were filled through ads — also the single biggest driver of your Performance Marketing revenue this period.
              </p>
            </div>
          </div>

          <p className="text-[10px] text-purple-300 font-bold mt-4 text-center uppercase tracking-wider relative z-10">
            * Contribution = performance bookings as a share of building capacity (not a raw before/after occupancy delta).
          </p>
        </motion.div>



      </main>

      {/* SECTION 7: FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-200 mt-12 pt-8 text-center text-[10px] sm:text-xs text-gray-500 leading-relaxed font-semibold">
        <p>
          Mathwaa - Marketing Report · 19 July 2026 · Windows: last 30 days (19 Jun - 19 Jul) & last 7 days (12 Jul - 19 Jul) · Revenue = Mathwaa net management fee share, cash-collected basis; LTV = committed term · Occupancy = performance bookings ÷ building capacity units.
        </p>
        <p className="mt-1 text-gray-400">
          Developed for Mathwaa Leadership & Board of Directors. All records audited and reconciled.
        </p>
      </footer>

      {/* Formulas & Calculations Popup Modal */}
      <FormulaModal 
        isOpen={isFormulaOpen} 
        onClose={() => setIsFormulaOpen(false)} 
        lang="en" 
      />
    </div>
  );
};

export default App_en;
