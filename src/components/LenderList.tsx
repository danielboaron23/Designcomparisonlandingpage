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
    <div className="relative bg-white flex flex-col md:flex-row min-h-[220px] border border-[#D6D6D6]">
      {/* Rank Badge */}
      <div className="absolute top-0 left-0 z-10">
          <div className="bg-black text-white text-[18px] font-bold w-[28px] h-[24px] flex items-center justify-center">
            {lender.rank}
          </div>
          <div className="absolute top-0 -right-[8px] w-0 h-0 border-l-[8px] border-l-black border-t-[24px] border-t-transparent transform rotate-180"></div>
      </div>

      {/* Promoted Label */}
      {lender.promoted && (
        <div className="absolute top-[2px] left-[48px] bg-[#E8F5F1] text-[#0E8806] text-[10px] font-bold px-2 py-1 uppercase tracking-wide rounded-[2px]">
          Promoted
        </div>
      )}

      {/* Left: Logo & Score */}
      <div className="w-full md:w-[240px] flex-shrink-0 flex flex-col justify-between p-6 md:pr-0">
          {/* Logo */}
          <div className="mt-4 mb-2">
             <div className={`text-3xl font-bold ${lender.logoColor} text-left`}>
                {lender.name}
             </div>
             {/* Placeholder for NMLS if we had it */}
          </div>

          {/* Score */}
          <div className="flex items-center gap-2">
              <div className="text-[33.5px] font-bold text-[#191919] tracking-[-0.7px] leading-none">{lender.score}</div>
              <div className="flex flex-col justify-center gap-1">
                  <div className="flex items-center gap-[2px]">
                      {[1,2,3,4,5].map(i => (
                          <svg key={i} width="15" height="14" viewBox="0 0 15 14" fill="none">
                              <path clipRule="evenodd" d="M7.1846 0C6.92422 0 4.81595 4.16577 4.81595 4.16577C4.81595 4.16577 0.0892754 4.75576 0.00164326 5.06381C-0.0858997 5.37186 3.3535 8.53792 3.3535 8.53792C3.3535 8.53792 2.54429 13.119 2.74575 13.2584C2.94664 13.3977 7.18453 11.2408 7.18453 11.2408C7.18453 11.2408 11.4192 13.3694 11.6223 13.2535C11.8249 13.1376 11.0156 8.53792 11.0156 8.53792C11.0156 8.53792 14.4809 5.28701 14.3676 5.06381C14.2542 4.84066 9.55495 4.16577 9.55495 4.16577C9.55495 4.16577 7.44334 0 7.1846 0Z" fill="#16CA92" fillRule="evenodd" />
                          </svg>
                      ))}
                  </div>
                  <div className="flex items-center text-[10px] text-[#191919] leading-none">
                      <span className="font-bold mr-[3px]">BestMoney</span>
                      <span className="font-normal">score</span>
                      <svg width="5" height="5" viewBox="0 0 5 5" fill="none" className="ml-1">
                          <path d="M2.46312 3.81813C2.57312 3.81705 2.67842 3.77336 2.75687 3.69625L4.79187 1.6625C4.83145 1.62322 4.86287 1.57651 4.88433 1.52505C4.90579 1.47358 4.91687 1.41839 4.91693 1.36263C4.91698 1.30687 4.90602 1.25165 4.88467 1.20015C4.86331 1.14864 4.83199 1.10186 4.7925 1.0625C4.71309 0.982796 4.60527 0.937891 4.49276 0.937656C4.38025 0.937422 4.27225 0.981878 4.1925 1.06125L2.45812 2.79563L0.723125 1.06125C0.683646 1.02198 0.636819 0.990864 0.585316 0.969687C0.533813 0.948511 0.478644 0.937687 0.422958 0.937832C0.367272 0.937977 0.312159 0.949089 0.260767 0.970533C0.209376 0.991977 0.162711 1.02333 0.123437 1.06281C0.084164 1.10229 0.0530511 1.14912 0.0318749 1.20062C0.0106988 1.25212 -0.000125696 1.30729 1.93958e-05 1.36298C0.000164488 1.41867 0.0112764 1.47378 0.0327206 1.52517C0.0541648 1.57656 0.0855214 1.62323 0.125 1.6625L2.15875 3.69625C2.19889 3.73571 2.24646 3.7668 2.29871 3.78772C2.35096 3.80864 2.40685 3.81898 2.46312 3.81813Z" fill="#191919"/>
                      </svg>
                  </div>
              </div>
          </div>
      </div>

      {/* Middle: Info */}
      <div className="flex-grow p-6 flex flex-col justify-center">
         <h3 className="text-[16px] font-bold text-[#191919] mb-1">{lender.name}</h3>
         {lender.tagline && (
             <p className="text-[14px] font-bold text-[#191919] mb-4 leading-tight">{lender.tagline}</p>
         )}

         <div className="flex flex-col gap-2">
             <div className="flex items-start gap-2">
                 <div className="w-[16px] h-[16px] flex-shrink-0 mt-1">
                    <svg width="100%" height="100%" viewBox="0 0 17 16" fill="none">
                        <path clipRule="evenodd" d="M15.7193 2.628C15.9068 2.81553 16.0121 3.06984 16.0121 3.335C16.0121 3.60016 15.9068 3.85447 15.7193 4.042L6.45229 13.31C6.35079 13.4115 6.23028 13.4921 6.09765 13.547C5.96501 13.602 5.82285 13.6303 5.67929 13.6303C5.53572 13.6303 5.39356 13.602 5.26093 13.547C5.1283 13.4921 5.00779 13.4115 4.90629 13.31L0.305288 8.71C0.209778 8.61775 0.133596 8.50741 0.0811868 8.3854C0.0287778 8.2634 0.00119157 8.13218 3.77567e-05 7.9994C-0.00111606 7.86662 0.0241857 7.73494 0.0744665 7.61205C0.124747 7.48915 0.199001 7.3775 0.292893 7.28361C0.386786 7.18971 0.498438 7.11546 0.621334 7.06518C0.744231 7.0149 0.87591 6.9896 1.00869 6.99075C1.14147 6.9919 1.27269 7.01949 1.39469 7.0719C1.5167 7.12431 1.62704 7.20049 1.71929 7.296L5.67929 11.256L14.3053 2.629C14.4928 2.44153 14.7471 2.33621 15.0123 2.33621C15.2775 2.33621 15.5318 2.44053 15.7193 2.628Z" fill="#1789D5" fillRule="evenodd" />
                    </svg>
                 </div>
                 <span className="text-[14px] text-[#191919]">APR: {lender.apr}</span>
             </div>
             <div className="flex items-start gap-2">
                 <div className="w-[16px] h-[16px] flex-shrink-0 mt-1">
                    <svg width="100%" height="100%" viewBox="0 0 17 16" fill="none">
                        <path clipRule="evenodd" d="M15.7193 2.628C15.9068 2.81553 16.0121 3.06984 16.0121 3.335C16.0121 3.60016 15.9068 3.85447 15.7193 4.042L6.45229 13.31C6.35079 13.4115 6.23028 13.4921 6.09765 13.547C5.96501 13.602 5.82285 13.6303 5.67929 13.6303C5.53572 13.6303 5.39356 13.602 5.26093 13.547C5.1283 13.4921 5.00779 13.4115 4.90629 13.31L0.305288 8.71C0.209778 8.61775 0.133596 8.50741 0.0811868 8.3854C0.0287778 8.2634 0.00119157 8.13218 3.77567e-05 7.9994C-0.00111606 7.86662 0.0241857 7.73494 0.0744665 7.61205C0.124747 7.48915 0.199001 7.3775 0.292893 7.28361C0.386786 7.18971 0.498438 7.11546 0.621334 7.06518C0.744231 7.0149 0.87591 6.9896 1.00869 6.99075C1.14147 6.9919 1.27269 7.01949 1.39469 7.0719C1.5167 7.12431 1.62704 7.20049 1.71929 7.296L5.67929 11.256L14.3053 2.629C14.4928 2.44153 14.7471 2.33621 15.0123 2.33621C15.2775 2.33621 15.5318 2.44053 15.7193 2.628Z" fill="#1789D5" fillRule="evenodd" />
                    </svg>
                 </div>
                 <span className="text-[14px] text-[#191919]">{lender.term}</span>
             </div>
             <div className="flex items-start gap-2">
                 <div className="w-[16px] h-[16px] flex-shrink-0 mt-1">
                    <svg width="100%" height="100%" viewBox="0 0 17 16" fill="none">
                        <path clipRule="evenodd" d="M15.7193 2.628C15.9068 2.81553 16.0121 3.06984 16.0121 3.335C16.0121 3.60016 15.9068 3.85447 15.7193 4.042L6.45229 13.31C6.35079 13.4115 6.23028 13.4921 6.09765 13.547C5.96501 13.602 5.82285 13.6303 5.67929 13.6303C5.53572 13.6303 5.39356 13.602 5.26093 13.547C5.1283 13.4921 5.00779 13.4115 4.90629 13.31L0.305288 8.71C0.209778 8.61775 0.133596 8.50741 0.0811868 8.3854C0.0287778 8.2634 0.00119157 8.13218 3.77567e-05 7.9994C-0.00111606 7.86662 0.0241857 7.73494 0.0744665 7.61205C0.124747 7.48915 0.199001 7.3775 0.292893 7.28361C0.386786 7.18971 0.498438 7.11546 0.621334 7.06518C0.744231 7.0149 0.87591 6.9896 1.00869 6.99075C1.14147 6.9919 1.27269 7.01949 1.39469 7.0719C1.5167 7.12431 1.62704 7.20049 1.71929 7.296L5.67929 11.256L14.3053 2.629C14.4928 2.44153 14.7471 2.33621 15.0123 2.33621C15.2775 2.33621 15.5318 2.44053 15.7193 2.628Z" fill="#1789D5" fillRule="evenodd" />
                    </svg>
                 </div>
                 <span className="text-[14px] text-[#191919]">{lender.creditScore}</span>
             </div>
             {lender.feature && (
                 <div className="flex items-start gap-2">
                     <div className="w-[16px] h-[16px] flex-shrink-0 mt-1">
                        <svg width="100%" height="100%" viewBox="0 0 17 16" fill="none">
                            <path clipRule="evenodd" d="M15.7193 2.628C15.9068 2.81553 16.0121 3.06984 16.0121 3.335C16.0121 3.60016 15.9068 3.85447 15.7193 4.042L6.45229 13.31C6.35079 13.4115 6.23028 13.4921 6.09765 13.547C5.96501 13.602 5.82285 13.6303 5.67929 13.6303C5.53572 13.6303 5.39356 13.602 5.26093 13.547C5.1283 13.4921 5.00779 13.4115 4.90629 13.31L0.305288 8.71C0.209778 8.61775 0.133596 8.50741 0.0811868 8.3854C0.0287778 8.2634 0.00119157 8.13218 3.77567e-05 7.9994C-0.00111606 7.86662 0.0241857 7.73494 0.0744665 7.61205C0.124747 7.48915 0.199001 7.3775 0.292893 7.28361C0.386786 7.18971 0.498438 7.11546 0.621334 7.06518C0.744231 7.0149 0.87591 6.9896 1.00869 6.99075C1.14147 6.9919 1.27269 7.01949 1.39469 7.0719C1.5167 7.12431 1.62704 7.20049 1.71929 7.296L5.67929 11.256L14.3053 2.629C14.4928 2.44153 14.7471 2.33621 15.0123 2.33621C15.2775 2.33621 15.5318 2.44053 15.7193 2.628Z" fill="#1789D5" fillRule="evenodd" />
                        </svg>
                     </div>
                     <span className="text-[14px] text-[#191919]">{lender.feature}</span>
                 </div>
             )}
         </div>
      </div>

      {/* Right: CTA & Trustpilot */}
      <div className="w-full md:w-[200px] flex-shrink-0 flex flex-col items-center justify-center p-6 gap-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-[#09553D] hover:bg-[#074430] text-white font-bold py-3 rounded-[2px] transition-colors uppercase text-[16px]"
          >
              Get My Rate
          </button>
          <div className="text-center">
             <span className="text-[14px] font-bold text-[#191919]">{lender.reviewCount} </span>
             <span className="text-[14px] font-bold text-[#191919] underline decoration-1 underline-offset-2">Reviews</span>
          </div>
          {lender.trustPilot && (
              <div className="flex items-center gap-1 mt-1">
                 <Star size={16} className="fill-[#00B67A] text-[#00B67A]" />
                 <span className="text-[12px] font-bold text-[#191919]">Trustpilot</span>
              </div>
          )}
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
        },
        {
            rank: 6,
            name: "Upstart",
            logoColor: "text-[#5E00F9]",
            promoted: false,
            tagline: "Smarter rates based on more than just your score",
            apr: "7.49% - 35.99%",
            term: "Loan term: 36-60 months",
            creditScore: "Credit Score: Fair/Good/Excellent",
            score: 9.1,
            reviewCount: "42,103",
            trustPilot: true,
            minApr: 7.49,
            maxApr: 35.99,
            minTerm: 36,
            maxTerm: 60,
            supportedCredit: ['Fair', 'Good', 'Excellent'],
            maxAmount: 50000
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
