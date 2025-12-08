import React, { useState, useRef, useEffect } from 'react';
import { DollarSign, CreditCard, Calendar, Percent, ChevronDown, Check } from 'lucide-react';
import svgPaths from '../imports/svg-itsl6riiej';

export function BestMoneyLogo() {
  return (
    <div className="h-[24px] relative shrink-0 w-[149.573px]" data-name="BestMoney-Logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 150 24">
        <g clipPath="url(#clip0_1_6153)" id="Frame">
          <path d={svgPaths.peec0500} fill="#16CA92" id="Vector" />
          <path d={svgPaths.p26c64500} fill="#49665D" id="Vector_2" />
          <path d={svgPaths.p1573cd80} fill="#49665D" id="Vector_3" />
          <path d={svgPaths.p39c94100} fill="#49665D" id="Vector_4" />
          <path d={svgPaths.p1b7e9800} fill="#49665D" id="Vector_5" />
          <path d={svgPaths.p1f0153e0} fill="#49665D" id="Vector_6" />
          <path d={svgPaths.p270f2680} fill="#16CA92" id="Vector_7" stroke="#16CA92" strokeWidth="0.676103" />
          <path d={svgPaths.p24e1a480} fill="#16CA92" id="Vector_8" stroke="#16CA92" strokeWidth="0.676103" />
          <path d={svgPaths.p2268fa00} fill="#16CA92" id="Vector_9" stroke="#16CA92" strokeWidth="0.676103" />
          <path d={svgPaths.p2c3ab830} fill="#16CA92" id="Vector_10" stroke="#16CA92" strokeWidth="0.676103" />
        </g>
        <defs>
          <clipPath id="clip0_1_6153">
            <rect fill="white" height="24" width="149.573" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

interface FilterDropdownProps {
  id: string;
  label: string;
  icon: React.ElementType;
  value: string | null;
  options: string[];
  isOpen: boolean;
  onToggle: (id: string) => void;
  onSelect: (id: string, val: string) => void;
}

function FilterDropdown({ id, label, icon: Icon, value, options, isOpen, onToggle, onSelect }: FilterDropdownProps) {
  return (
    <div className="relative">
      <button 
        onClick={(e) => { e.stopPropagation(); onToggle(id); }}
        className={`w-full h-[54px] bg-white rounded-lg px-4 flex items-center justify-between transition-all duration-200 border ${
          isOpen || value ? 'border-[#16CA92] ring-1 ring-[#16CA92/20] shadow-[0px_0px_0px_3px_rgba(22,202,146,0.1)]' : 'border-[#BDBDBD] hover:border-[#16CA92] hover:shadow-sm'
        }`}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className={`transition-colors ${value || isOpen ? 'text-[#16CA92]' : 'text-[#191919]'}`}>
            <Icon size={20} strokeWidth={2} />
          </div>
          <div className="flex flex-col items-start truncate">
             {value ? (
                 <>
                    <span className="text-[10px] text-[#787878] uppercase font-bold tracking-wide leading-none mb-0.5">{label}</span>
                    <span className="text-[14px] font-bold text-[#191919] truncate">{value}</span>
                 </>
             ) : (
                 <span className="text-[16px] text-[#2D2D2D] font-medium">{label}</span>
             )}
          </div>
        </div>
        <ChevronDown 
          size={16} 
          strokeWidth={2.5}
          className={`text-[#106197] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-lg shadow-[0px_8px_24px_rgba(0,0,0,0.12)] border border-[#E5E5E5] z-50 py-2 overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onSelect(id, opt)}
              className={`w-full text-left px-4 py-2.5 text-[14px] transition-colors flex items-center justify-between group ${
                value === opt ? 'bg-[#F0FDF9] text-[#16CA92] font-semibold' : 'text-[#4C4C4C] hover:bg-[#F8F9FA] hover:text-[#191919]'
              }`}
            >
              {opt}
              {value === opt && <Check size={16} strokeWidth={2.5} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface HeaderProps {
  onFilterChange?: (filters: { amount: string | null; credit: string | null; term: string | null; apr: string | null }) => void;
}

export function Header({ onFilterChange }: HeaderProps) {
  const [isSticky, setIsSticky] = useState(false);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    amount: null as string | null,
    credit: null as string | null,
    term: null as string | null,
    apr: null as string | null
  });

  useEffect(() => {
      const updateHeight = () => {
          if (placeholderRef.current && !isSticky) {
              setPlaceholderHeight(placeholderRef.current.offsetHeight);
          }
      };
      updateHeight();
      window.addEventListener('resize', updateHeight);
      
      const handleScroll = () => {
          if (placeholderRef.current) {
              const rect = placeholderRef.current.getBoundingClientRect();
              setIsSticky(rect.top <= 0);
          }
      };
      window.addEventListener('scroll', handleScroll);
      
      return () => {
          window.removeEventListener('resize', updateHeight);
          window.removeEventListener('scroll', handleScroll);
      };
  }, [isSticky]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const toggleDropdown = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const handleSelect = (id: string, value: string) => {
    const newFilters = { ...filters, [id]: value };
    setFilters(newFilters);
    setOpenDropdown(null);
    if (onFilterChange) onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = { amount: null, credit: null, term: null, apr: null };
    setFilters(resetFilters);
    setOpenDropdown(null);
    if (onFilterChange) onFilterChange(resetFilters);
  };

  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="flex flex-col w-full font-['Hurme_Geometric_Sans_3',sans-serif]">
      {/* Top Disclaimer Bar */}
      <div className="bg-[#F5F5F5] py-2 px-4 text-center border-b border-[#D6D6D6]">
        <p className="text-[14px] text-neutral-900">
          The listings featured on this site are from companies from which this site receives compensation. This influences where, how and in what order such listings appear on this site.
        </p>
      </div>

      {/* Navigation Bar */}
      <div className="bg-white border-b border-[#D6D6D6]">
        <div className="max-w-[1440px] mx-auto px-4 xl:px-[112px] h-[53px] flex items-center justify-between">
          <BestMoneyLogo />
          
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-8">
              <a href="#" className="text-[16px] text-neutral-900 hover:text-[#16CA92]">Purchase</a>
              <a href="#" className="text-[16px] text-[#16CA92] font-semibold">Refinance</a>
              <div className="flex items-center gap-1 cursor-pointer group">
                <span className="text-[16px] text-neutral-900 group-hover:text-[#16CA92]">Best for</span>
                <svg width="8" height="5" viewBox="0 0 8 5" fill="none">
                  <path d="M4 5L0 0H8L4 5Z" fill="currentColor" className="text-neutral-900 group-hover:text-[#16CA92]"/>
                </svg>
              </div>
              <a href="#" className="text-[16px] text-neutral-900 hover:text-[#16CA92]">Reviews</a>
              <a href="#" className="text-[16px] text-neutral-900 hover:text-[#16CA92]">Learn</a>
            </div>
            
            <div className="flex items-center gap-1">
               <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d={svgPaths.p1e173e80} fill="#171717"/>
               </svg>
               <span className="text-[14px] font-semibold tracking-wide">(888) - 408 - 7224</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white pt-12 pb-8 border-b border-[#D5D5D5]">
        <div className="max-w-[1440px] mx-auto px-4 xl:px-[112px] relative">
            <div className="absolute top-[-16px] right-4 xl:right-[112px]">
                <a href="#" className="text-[14px] text-neutral-900 underline">Advertising Disclosure</a>
            </div>

            <div className="flex items-center gap-1 mb-3">
                 <div className="w-4 h-4 relative">
                    <svg viewBox="0 0 16 16" fill="none">
                         <path d={svgPaths.p5251000} fill="#16CA92" />
                         <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.p27cde200} fill="#171717" />
                    </svg>
                 </div>
                 <span className="text-[14px] text-neutral-900">Last updated:</span>
                 <span className="text-[14px] font-semibold text-neutral-900">August 2024</span>
            </div>

            <h1 className="text-[38px] leading-tight font-bold text-[#191919] mb-1">
                Our <span className="text-[#16CA92]">Best Personal Loan</span> Lenders 2025
            </h1>
            <h2 className="text-[34px] leading-tight font-semibold text-[#191919] mb-3">
                Get the cash you need, fast
            </h2>
            <p className="text-[18px] leading-relaxed text-[#191919] max-w-[840px] mb-8">
                With lower interest rates, you can get the funds you need while saving thousands on payments. Compare our top personal loans and lock in your rate today.
            </p>

            {/* Filter Bar */}
            <div 
                ref={placeholderRef}
                style={{ height: isSticky ? placeholderHeight : 'auto' }}
                className="relative z-20"
            >
                <div className={`transition-all duration-300 ease-in-out ${
                    isSticky 
                    ? 'fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50 py-4 border-b border-[#D6D6D6]' 
                    : 'bg-white shadow-[0px_0px_12px_rgba(0,0,0,0.15)] rounded-lg p-5'
                }`}>
                    <div className={isSticky ? 'max-w-[1440px] mx-auto px-4 xl:px-[112px]' : ''}>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none">
                                    <path d={svgPaths.p1b636280} fill="#191919"/>
                                    <path d={svgPaths.p8fb5f80} fill="#191919"/>
                                    <path d={svgPaths.p220929c0} fill="#191919"/>
                                </svg>
                                <span className="text-[18px] font-semibold text-[#191919]">Filter Results</span>
                                <span className="text-[14px] text-[#191919]">
                                    {activeCount > 0 ? `(${activeCount} filters active)` : '(6 Results)'}
                                </span>
                            </div>
                            <button 
                                onClick={handleReset}
                                className={`flex items-center gap-2 text-[14px] underline transition-colors ${
                                    activeCount > 0 ? 'text-[#106197] font-semibold' : 'text-[#787878]'
                                }`}
                            >
                                Reset all
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`rotate-180 transition-opacity ${activeCount > 0 ? 'opacity-100' : 'opacity-50'}`}>
                                <path fillRule="evenodd" clipRule="evenodd" d={svgPaths.p22e43900} fill="currentColor"/>
                                </svg>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                            <FilterDropdown 
                                id="amount"
                                label="Loan Amount"
                                icon={DollarSign}
                                value={filters.amount}
                                options={['$1,000 - $4,999', '$5,000 - $9,999', '$10,000 - $19,999', '$20,000 - $49,999', '$50,000+']}
                                isOpen={openDropdown === 'amount'}
                                onToggle={toggleDropdown}
                                onSelect={handleSelect}
                            />
                            <FilterDropdown 
                                id="credit"
                                label="Credit Score"
                                icon={CreditCard}
                                value={filters.credit}
                                options={['Excellent (720+)', 'Good (690-719)', 'Fair (630-689)', 'Poor (<629)']}
                                isOpen={openDropdown === 'credit'}
                                onToggle={toggleDropdown}
                                onSelect={handleSelect}
                            />
                            <FilterDropdown 
                                id="term"
                                label="Loan Term"
                                icon={Calendar}
                                value={filters.term}
                                options={['12 - 24 Months', '24 - 48 Months', '48 - 60 Months', '60+ Months']}
                                isOpen={openDropdown === 'term'}
                                onToggle={toggleDropdown}
                                onSelect={handleSelect}
                            />
                            <FilterDropdown 
                                id="apr"
                                label="APR Range"
                                icon={Percent}
                                value={filters.apr}
                                options={['Below 7%', '7% - 15%', '15% - 25%', 'Above 25%']}
                                isOpen={openDropdown === 'apr'}
                                onToggle={toggleDropdown}
                                onSelect={handleSelect}
                            />
                        </div>
                        <p className={`text-[12px] text-[#4C4C4C] transition-all duration-300 ${
                            isSticky ? 'h-0 opacity-0 overflow-hidden m-0' : 'h-auto opacity-100'
                        }`}>Select filters to see your personalized rates</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
