import React, { useState } from 'react';
import svgPaths from '../imports/svg-itsl6riiej';

export function Sidebar() {
  const [expanded, setExpanded] = useState<string | null>("trustpilot");

  const toggle = (section: string) => {
    setExpanded(expanded === section ? null : section);
  };

  return (
    <div className="w-full xl:w-[306px] flex-shrink-0 flex flex-col gap-8 sticky top-[140px] px-[0px] py-[8px]">
        {/* Social Proof Box */}
        <div className="bg-white border border-[#D6D6D6] p-6 flex items-center gap-4 h-[152px] rounded-[8px] shadow-[0px_4px_8px_rgba(0,0,0,0.1)]">
             <div className="flex flex-col gap-1">
                <h3 className="text-[20px] font-semibold text-[#191919]">16 CH limit</h3>
                <p className="text-[14px] text-[#4C4C4C] leading-tight">40 CH limitation 40 CH1 limitation 40 CH1</p>
             </div>
             <div className="w-[70px] h-[80px] border border-[#F0F0F0] bg-[#F9FAFB] shrink-0 rounded-[4px]"></div>
        </div>

        {/* Score Expand Section */}
        <div className="w-full">
             <h3 className="text-[18px] font-bold text-[#191919] mb-2">BestMoney Total Score</h3>
             <p className="text-[14px] text-[#4C4C4C] mb-4">
                Our product scores, rated on a scale of 0-5, consist of a combination of the following 3 components:
             </p>

             <div className="border-t border-[#E5E5E5]">
                 {/* Accordion Item 1 */}
                 <div className="border-b border-[#E5E5E5]">
                     <button onClick={() => toggle('trustpilot')} className="w-full flex items-center justify-between py-3 text-left hover:bg-[#F9FAFB] rounded-[4px] px-1 -mx-1">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d={svgPaths.p348dcd00} fill="#00B67A"/></svg>
                            </div>
                            <span className="text-[14px] font-semibold text-[#191919]">TrustPilot Score</span>
                         </div>
                         <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`transition-transform ${expanded === 'trustpilot' ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p151bdd00} fill="#16CA92"/>
                         </svg>
                     </button>
                     {expanded === 'trustpilot' && (
                         <div className="pb-3 px-1 text-[12px] text-[#4C4C4C]">
                             Based on verified user reviews and ratings from TrustPilot.
                         </div>
                     )}
                 </div>

                 {/* Accordion Item 2 */}
                 <div className="border-b border-[#E5E5E5]">
                     <button onClick={() => toggle('clicktrend')} className="w-full flex items-center justify-between py-3 text-left hover:bg-[#F9FAFB] rounded-[4px] px-1 -mx-1">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                                <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                                     <path d={svgPaths.p11ddb500} fill="#FFD044"/>
                                     <path d={svgPaths.p224486c0} fill="#FFD044"/>
                                     <path d={svgPaths.p2c2ae230} fill="#FFECB4"/>
                                     <path d={svgPaths.pab08600} fill="#FFECB4"/>
                                </svg>
                            </div>
                            <span className="text-[14px] font-semibold text-[#191919]">Click Trend</span>
                         </div>
                         <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`transition-transform ${expanded === 'clicktrend' ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p151bdd00} fill="#16CA92"/>
                         </svg>
                     </button>
                     {expanded === 'clicktrend' && (
                         <div className="pb-3 px-1 text-[12px] text-[#4C4C4C]">
                             Analysis of popularity and user interest over time.
                         </div>
                     )}
                 </div>

                 {/* Accordion Item 3 */}
                 <div className="border-b border-[#E5E5E5]">
                     <button onClick={() => toggle('products')} className="w-full flex items-center justify-between py-3 text-left hover:bg-[#F9FAFB] rounded-[4px] px-1 -mx-1">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                                {/* Editorial Score Icon from Figma */}
                                <svg width="15" height="21" viewBox="0 0 15 21" fill="none">
                                    <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.pf455340} fill="white"/>
                                    <path d={svgPaths.pf455340} stroke="#171717" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.78"/>
                                    <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.p34befd40} fill="white"/>
                                    <path d={svgPaths.p34befd40} stroke="#171717" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.78"/>
                                    <ellipse cx="7.44882" cy="7.53286" rx="7.05882" ry="7.14286" fill="white" stroke="#171717" strokeWidth="0.78"/>
                                    <path d={svgPaths.p28d96900} stroke="#16CA92" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3572"/>
                                </svg>
                            </div>
                            <span className="text-[14px] font-semibold text-[#191919]">Products & Features</span>
                         </div>
                         <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`transition-transform ${expanded === 'products' ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p151bdd00} fill="#16CA92"/>
                         </svg>
                     </button>
                     {expanded === 'products' && (
                         <div className="pb-3 px-1 text-[12px] text-[#4C4C4C]">
                             Evaluation of loan terms, APR ranges, and special features.
                         </div>
                     )}
                 </div>
             </div>
        </div>

        <div className="h-px w-full bg-[#E5E5E5]"></div>

        {/* Must Reads */}
        <div className="flex flex-col gap-6">
            <h3 className="text-[18px] font-bold text-[#191919]">Must Reads</h3>
            
            <div className="flex flex-col gap-2 pb-4 border-b border-[#F0F0F0] last:border-0 last:pb-0">
                <a href="#" className="text-[14px] font-semibold text-[#191919] hover:text-[#16CA92] leading-[1.4]">How to Take Advantage of Falling Mortgage Rates</a>
                <span className="text-[12px] text-[#717182]">July 11, 2019</span>
            </div>

            <div className="flex flex-col gap-2 pb-4 border-b border-[#F0F0F0] last:border-0 last:pb-0">
                <a href="#" className="text-[14px] font-semibold text-[#191919] hover:text-[#16CA92] leading-[1.4]">What's It Really Like to Get a Mortgage Online? 3 Borrowers Tell</a>
                <span className="text-[12px] text-[#717182]">October 2, 2019</span>
            </div>

             <div className="flex flex-col gap-2 pb-4 border-b border-[#F0F0F0] last:border-0 last:pb-0">
                <a href="#" className="text-[14px] font-semibold text-[#191919] hover:text-[#16CA92] underline leading-[1.4]">Mortgage Rates Drop to Lowest in Over a Year</a>
                <span className="text-[12px] text-[#717182]">December 8, 2019</span>
            </div>

            <a href="#" className="text-[14px] font-semibold text-[#16CA92] hover:underline mt-2">Read More articles</a>
        </div>
    </div>
  );
}
