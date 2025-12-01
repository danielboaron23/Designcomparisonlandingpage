import React, { useState } from 'react';
import { Star } from 'lucide-react';
import svgPaths from '../imports/svg-itsl6riiej';
import { GetRateModal } from './GetRateModal';

interface LenderProps {
  rank: number;
  name: string;
  logoColor: string;
  promoted?: boolean;
  tagline?: string;
  apr: string;
  term: string;
  creditScore: string;
  feature?: string;
  score: number;
  reviewCount: string;
  trustPilot?: boolean;
  // Data properties for filtering
  minApr: number;
  maxApr: number;
  minTerm: number;
  maxTerm: number;
  supportedCredit: string[]; // 'Poor', 'Fair', 'Good', 'Excellent'
  maxAmount: number;
}

const TrustPilotLogo = () => (
    <div className="flex items-center gap-1">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
             <path d={svgPaths.p348dcd00} fill="#00B67A"/>
        </svg>
        <span className="text-[12px] font-semibold text-[#191919]">Trustpilot</span>
    </div>
);

export function LenderCard({ lender }: { lender: LenderProps }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
    <div className="relative bg-white rounded-lg shadow-[0px_4px_8px_rgba(0,0,0,0.1)] p-6 flex flex-col sm:flex-row gap-6 border border-[#D6D6D6]">
      {/* Rank Badge */}
      <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#171717] text-white rounded-full flex items-center justify-center font-bold text-[14px] z-10">
        #{lender.rank}
      </div>

      {/* Promoted Label */}
      {lender.promoted && (
        <div className="absolute -top-[1px] left-8 bg-[#E8F5F1] text-[#0E8806] text-[12px] font-semibold px-3 py-1 rounded-b-md uppercase tracking-wide border-t-2 border-[#16CA92]">
          Promoted by Credible
        </div>
      )}

      {/* Left: Logo Area */}
      <div className="w-full sm:w-[140px] flex-shrink-0 flex flex-col items-center justify-center sm:border-r sm:border-[#F0F0F0] sm:pr-4 border-b border-[#F0F0F0] pb-4 sm:pb-0 sm:border-b-0">
         <div className={`w-full h-[60px] flex items-center justify-center text-2xl font-bold ${lender.logoColor}`}>
            {lender.name}
         </div>
      </div>

      {/* Middle: Info */}
      <div className="flex-grow flex flex-col justify-center">
         <div className="flex items-center gap-2 mb-1">
            <h3 className="text-[20px] font-bold text-[#191919]">{lender.name}</h3>
             <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d={svgPaths.p5251000} fill="#16CA92" />
                <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.p27cde200} fill="#171717" />
            </svg>
         </div>
         
         {lender.tagline && (
             <p className="text-[14px] font-semibold text-[#191919] mb-3">{lender.tagline}</p>
         )}

         <div className="mb-3">
             <p className="text-[14px] text-[#4C4C4C]">
                <span className="font-semibold">APR:</span> {lender.apr}
             </p>
         </div>

         <div className="space-y-1">
             <div className="flex items-center gap-2">
                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path fillRule="evenodd" clipRule="evenodd" d={svgPaths.p1b4690f0} fill="#106197"/></svg>
                 <span className="text-[14px] text-[#4C4C4C]">{lender.term}</span>
             </div>
             <div className="flex items-center gap-2">
                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path fillRule="evenodd" clipRule="evenodd" d={svgPaths.p1b4690f0} fill="#106197"/></svg>
                 <span className="text-[14px] text-[#4C4C4C]">{lender.creditScore}</span>
             </div>
             {lender.feature && (
                 <div className="flex items-center gap-2">
                     <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path fillRule="evenodd" clipRule="evenodd" d={svgPaths.p1b4690f0} fill="#106197"/></svg>
                     <span className="text-[14px] text-[#4C4C4C]">{lender.feature}</span>
                 </div>
             )}
         </div>
      </div>

      {/* Right: Score & CTA */}
      <div className="w-full sm:w-[220px] flex-shrink-0 flex flex-col items-center justify-between sm:border-l sm:border-[#F0F0F0] sm:pl-4 py-2 border-t border-[#F0F0F0] pt-4 sm:pt-2 sm:border-t-0">
          <div className="text-center w-full">
             <div className="flex items-center justify-center gap-1 mb-1">
                <span className="text-[32px] font-bold text-[#191919] leading-none">{lender.score}</span>
                <div className="flex flex-col items-start">
                    <div className="flex">
                        {[1,2,3,4,5].map(i => (
                            <Star key={i} size={12} className="fill-[#16CA92] text-[#16CA92]" />
                        ))}
                    </div>
                    <span className="text-[10px] text-[#787878] uppercase font-semibold">Review Score</span>
                </div>
             </div>
             {lender.trustPilot && (
                 <div className="flex justify-center mb-4">
                    <TrustPilotLogo />
                 </div>
             )}
          </div>

          <div className="w-full">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-[#49665D] hover:bg-[#3a524a] text-white font-semibold py-3 rounded-[4px] mb-2 transition-colors uppercase text-[16px]"
              >
                  Get My Rate
              </button>
              <div className="text-center">
                 <div className="flex justify-center gap-0.5 mb-0.5">
                    {[1,2,3,4,5].map(i => (
                        <Star key={i} size={10} className="fill-[#00B67A] text-[#00B67A]" />
                    ))}
                 </div>
                 <p className="text-[12px] font-semibold underline text-[#191919]">{lender.reviewCount} Reviews</p>
              </div>
          </div>
      </div>
    </div>
    <GetRateModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        lenderName={lender.name}
        lenderLogoColor={lender.logoColor}
    />
    </>
  );
}

interface FilterState {
  amount: string | null;
  credit: string | null;
  term: string | null;
  apr: string | null;
}

export function LenderList({ filters }: { filters?: FilterState }) {
    const allLenders: LenderProps[] = [
        {
            rank: 1,
            name: "LendingTree",
            logoColor: "text-[#00C4FF]",
            tagline: "Banks compete, you enjoy low rates",
            apr: "6.99% - 35.99%",
            term: "Loan term: 12-144 months",
            creditScore: "Credit Score: Poor/Fair/Good/Excellent",
            score: 9.8,
            reviewCount: "14,925",
            trustPilot: true,
            minApr: 6.99,
            maxApr: 35.99,
            minTerm: 12,
            maxTerm: 144,
            supportedCredit: ['Poor', 'Fair', 'Good', 'Excellent'],
            maxAmount: 50000
        },
        {
            rank: 2,
            name: "Credible",
            logoColor: "text-[#0047BB]",
            tagline: "Free to use, no hidden fees",
            apr: "6.69% - 35.99%",
            term: "Loan term: 12-120 months",
            creditScore: "Credit Score: Fair/Good/Excellent",
            score: 9.2,
            reviewCount: "8,336",
            trustPilot: true,
            minApr: 6.69,
            maxApr: 35.99,
            minTerm: 12,
            maxTerm: 120,
            supportedCredit: ['Fair', 'Good', 'Excellent'],
            maxAmount: 100000
        },
        {
            rank: 3,
            name: "SoFi",
            logoColor: "text-[#0084AE]",
            promoted: true,
            tagline: "Prequalify for your rate in 2 minutes",
            apr: "8.99% - 35.49% (with all discounts)",
            term: "Loan term: 24-84 months",
            creditScore: "Credit Score: Good/Excellent",
            feature: "Rate discount with AutoPay",
            score: 9.3,
            reviewCount: "9,608",
            trustPilot: true,
            minApr: 8.99,
            maxApr: 35.49,
            minTerm: 24,
            maxTerm: 84,
            supportedCredit: ['Good', 'Excellent'],
            maxAmount: 100000
        },
        {
            rank: 4,
            name: "Best Egg",
            logoColor: "text-[#00524C]", 
            promoted: true, 
            tagline: "Get funding in as little as 1 day",
            apr: "6.99% - 35.99%",
            term: "Loan term: 36-60 months",
            creditScore: "Credit Score: Fair/Good/Excellent",
            score: 8.7,
            reviewCount: "10,596",
            trustPilot: true,
            minApr: 6.99,
            maxApr: 35.99,
            minTerm: 36,
            maxTerm: 60,
            supportedCredit: ['Fair', 'Good', 'Excellent'],
            maxAmount: 50000
        },
        {
            rank: 5,
            name: "LightStream",
            logoColor: "text-[#F58220]",
            promoted: true,
            tagline: "The loan that rewards your credit",
            apr: "6.69% - 25.29% (with autopay)*",
            term: "Loan term: 24-84 months*",
            creditScore: "Credit Score: Good/Excellent",
            score: 8.8,
            reviewCount: "96",
            trustPilot: true,
            minApr: 6.69,
            maxApr: 25.29,
            minTerm: 24,
            maxTerm: 84,
            supportedCredit: ['Good', 'Excellent'],
            maxAmount: 100000
        }
    ];

    const filteredLenders = allLenders.filter(lender => {
        if (!filters) return true;

        // Amount Filter
        if (filters.amount) {
            let min = 0;
            let max = Infinity;
            if (filters.amount.includes('50,000+')) {
                min = 50000;
            } else {
                const parts = filters.amount.replace(/\$|,/g, '').split('-');
                if (parts.length === 2) {
                    min = Number(parts[0]);
                    max = Number(parts[1]);
                }
            }
            // If lender max amount is less than the requested range start, exclude it.
            // (Simple logic: can the lender support *any* amount in this range?)
            // Let's say if lender max < requested min, it's a no.
            if (lender.maxAmount < min) return false;
        }

        // Credit Score Filter
        if (filters.credit) {
            // Extract the label part "Excellent", "Good", "Fair", "Poor"
            const scoreLabel = filters.credit.split(' ')[0];
            if (!lender.supportedCredit.includes(scoreLabel)) return false;
        }

        // Term Filter
        if (filters.term) {
            // Parse range "12 - 24"
            let min = 0;
            let max = Infinity;
            if (filters.term.includes('60+')) {
                min = 60;
            } else {
                const parts = filters.term.replace(/ Months/g, '').split('-');
                if (parts.length === 2) {
                    min = Number(parts[0]);
                    max = Number(parts[1]);
                }
            }
            // Check overlap
            const overlap = Math.max(min, lender.minTerm) <= Math.min(max, lender.maxTerm);
            if (!overlap) return false;
        }

        // APR Filter
        if (filters.apr) {
            let userMinApr = 0;
            let userMaxApr = 100;

            if (filters.apr.includes('Below 7%')) {
                userMaxApr = 7;
            } else if (filters.apr.includes('Above 25%')) {
                userMinApr = 25;
            } else {
                // "7% - 15%"
                const parts = filters.apr.replace(/%/g, '').split('-');
                if (parts.length === 2) {
                    userMinApr = Number(parts[0]);
                    userMaxApr = Number(parts[1]);
                }
            }

            // Check overlap
            const overlap = Math.max(userMinApr, lender.minApr) <= Math.min(userMaxApr, lender.maxApr);
            if (!overlap) return false;
        }

        return true;
    });

    return (
        <div className="flex flex-col gap-4 w-full max-w-[884px]">
            {filteredLenders.length > 0 ? (
                filteredLenders.map(lender => (
                    <LenderCard key={lender.name} lender={lender} />
                ))
            ) : (
                <div className="p-8 bg-white rounded-lg border border-[#D6D6D6] text-center">
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">No matching lenders found</h3>
                    <p className="text-neutral-600">Try adjusting your filters to see more results.</p>
                </div>
            )}
        </div>
    );
}
