import React, { useState } from 'react';
import svgPaths from '../imports/svg-itsl6riiej';

export function Sidebar() {
  const [expanded, setExpanded] = useState<string | null>("trustpilot");

  const toggle = (section: string) => {
    setExpanded(expanded === section ? null : section);
  };

  return (
    <div className="w-full xl:w-[306px] flex-shrink-0 flex flex-col gap-8">
        {/* Social Proof Box */}
        <div className="bg-white border border-[#D6D6D6] p-6 flex items-center gap-4 h-[152px]">
             <div className="flex flex-col gap-1">
                <h3 className="text-[20px] font-semibold text-neutral-900">16 CH limit</h3>
                <p className="text-[14px] text-neutral-900 leading-tight">40 CH limitation 40 CH1 limitation 40 CH1</p>
             </div>
             <div className="w-[70px] h-[80px] border border-neutral-100 bg-gray-50 shrink-0"></div>
        </div>

        {/* Score Expand Section */}
        <div className="w-full">
             <h3 className="text-[18px] font-semibold text-neutral-900 mb-2">BestMoney Total Score</h3>
             <p className="text-[14px] text-neutral-900 mb-4">
                Our product scores, rated on a scale of 0-5, consist of a combination of the following 3 components:
             </p>

             <div className="border-t border-[#CFCFCF]">
                 {/* Accordion Item 1 */}
                 <div className="border-b border-[#CFCFCF]">
                     <button onClick={() => toggle('trustpilot')} className="w-full flex items-center justify-between py-3 text-left">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d={svgPaths.p348dcd00} fill="#00B67A"/></svg>
                            </div>
                            <span className="text-[14px] font-semibold text-neutral-900">TrustPilot Score</span>
                         </div>
                         <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`transition-transform ${expanded === 'trustpilot' ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p151bdd00} fill="#1564BF"/>
                         </svg>
                     </button>
                     {expanded === 'trustpilot' && (
                         <div className="pb-3 text-[12px] text-gray-600">
                             Based on verified user reviews and ratings from TrustPilot.
                         </div>
                     )}
                 </div>

                 {/* Accordion Item 2 */}
                 <div className="border-b border-[#CFCFCF]">
                     <button onClick={() => toggle('clicktrend')} className="w-full flex items-center justify-between py-3 text-left">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                                <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                                     <path d={svgPaths.p11ddb500} fill="#FFD044"/>
                                     <path d={svgPaths.p224486c0} fill="#FFD044"/>
                                     <path d={svgPaths.p2c2ae230} fill="#FFECB4"/>
                                     <path d={svgPaths.pab08600} fill="#FFECB4"/>
                                </svg>
                            </div>
                            <span className="text-[14px] font-semibold text-neutral-900">Click Trend</span>
                         </div>
                         <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`transition-transform ${expanded === 'clicktrend' ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p151bdd00} fill="#1564BF"/>
                         </svg>
                     </button>
                     {expanded === 'clicktrend' && (
                         <div className="pb-3 text-[12px] text-gray-600">
                             Analysis of popularity and user interest over time.
                         </div>
                     )}
                 </div>

                 {/* Accordion Item 3 */}
                 <div className="border-b border-[#CFCFCF]">
                     <button onClick={() => toggle('products')} className="w-full flex items-center justify-between py-3 text-left">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                                {/* Editorial Score Icon from Figma */}
                                <svg width="15" height="21" viewBox="0 0 15 21" fill="none">
                                    <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.pf455340} fill="white"/>
                                    <path d={svgPaths.pf455340} stroke="#171717" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.78"/>
                                    <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.p34befd40} fill="white"/>
                                    <path d={svgPaths.p34befd40} stroke="#171717" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.78"/>
                                    <ellipse cx="7.44882" cy="7.53286" rx="7.05882" ry="7.14286" fill="white" stroke="#171717" strokeWidth="0.78"/>
                                    <path d={svgPaths.p28d96900} stroke="#1564BF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3572"/>
                                </svg>
                            </div>
                            <span className="text-[14px] font-semibold text-neutral-900">Products & Features</span>
                         </div>
                         <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className={`transition-transform ${expanded === 'products' ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p151bdd00} fill="#1564BF"/>
                         </svg>
                     </button>
                     {expanded === 'products' && (
                         <div className="pb-3 text-[12px] text-gray-600">
                             Evaluation of loan terms, APR ranges, and special features.
                         </div>
                     )}
                 </div>
             </div>
        </div>

        <div className="h-px w-full bg-[#E3E3E2]"></div>

        {/* Must Reads */}
        <div className="flex flex-col gap-6">
            <h3 className="text-[18px] font-semibold text-neutral-900">Must Reads</h3>
            
            <div className="flex flex-col gap-2">
                <a href="#" className="text-[14px] text-neutral-900 hover:text-[#1564BF]">How to Take Advantage of Falling Mortgage Rates</a>
                <span className="text-[12px] text-[#787878]">July 11, 2019</span>
            </div>

            <div className="flex flex-col gap-2">
                <a href="#" className="text-[14px] text-neutral-900 hover:text-[#1564BF]">What's It Really Like to Get a Mortgage Online? 3 Borrowers Tell</a>
                <span className="text-[12px] text-[#787878]">October 2, 2019</span>
            </div>

             <div className="flex flex-col gap-2">
                <a href="#" className="text-[14px] text-neutral-900 hover:text-[#1564BF] underline">Mortgage Rates Drop to Lowest in Over a Year</a>
                <span className="text-[12px] text-[#787878]">December 8, 2019</span>
            </div>

            <a href="#" className="text-[14px] font-semibold text-[#1564BF] hover:underline">Read More articles</a>
        </div>
    </div>
  );
}
