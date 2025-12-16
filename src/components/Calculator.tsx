import React, { useState, useEffect } from 'react';
import svgPaths from '../imports/svg-itsl6riiej';

export function Calculator({ onShowRelevantOffers }: { onShowRelevantOffers?: (amount: number, termYears: number, apr: number) => void }) {
  // State
  const [balance, setBalance] = useState(10000);
  const [currentPayment, setCurrentPayment] = useState(200);
  const [currentRate, setCurrentRate] = useState(12); // 12%
  
  const [newTermYears, setNewTermYears] = useState(5);
  const [newRate, setNewRate] = useState(8); // 8%

  const [fees, setFees] = useState({
      origination: false,
      late: false,
      prepayment: false
  });

  const [isExpanded, setIsExpanded] = useState(false);

  // Results State
  const [results, setResults] = useState({
      newMonthlyPayment: 0,
      oldMonthlyPayment: 0,
      monthlyDifference: 0,
      monthlyDiffPercent: 0,
      oldTotalInterest: 0,
      newTotalInterest: 0,
      totalInterestDiff: 0,
      oldTotalPayment: 0,
      newTotalPayment: 0,
      loanTermDiff: 0,
      oldTermMonths: 0,
      newTermMonths: 0,
      isValid: true
  });

  useEffect(() => {
      calculate();
  }, [balance, currentPayment, currentRate, newTermYears, newRate]);

  const calculate = () => {
      const rOld = currentRate / 100 / 12;
      const rNew = newRate / 100 / 12;
      const nNew = newTermYears * 12;

      // New Loan Calculation
      let pmtNew = 0;
      if (rNew === 0) {
          pmtNew = balance / nNew;
      } else {
          pmtNew = balance * (rNew * Math.pow(1 + rNew, nNew)) / (Math.pow(1 + rNew, nNew) - 1);
      }

      // Old Loan Calculation (Remaining Term)
      // n = -ln(1 - (r * P) / PMT) / ln(1 + r)
      let nOld = 0;
      let isValid = true;

      if (currentRate === 0) {
          nOld = balance / currentPayment;
      } else {
          const numerator = 1 - (rOld * balance) / currentPayment;
          if (numerator <= 0) {
              isValid = false; // Payment too low to cover interest
              nOld = 0;
          } else {
              nOld = -Math.log(numerator) / Math.log(1 + rOld);
          }
      }

      if (!isValid) {
          setResults(prev => ({ ...prev, isValid: false }));
          return;
      }

      const totalOld = currentPayment * nOld;
      const totalNew = pmtNew * nNew;
      
      const interestOld = totalOld - balance;
      const interestNew = totalNew - balance;

      setResults({
          newMonthlyPayment: pmtNew,
          oldMonthlyPayment: currentPayment,
          monthlyDifference: currentPayment - pmtNew,
          monthlyDiffPercent: ((currentPayment - pmtNew) / currentPayment) * 100,
          oldTotalInterest: interestOld,
          newTotalInterest: interestNew,
          totalInterestDiff: interestOld - interestNew,
          oldTotalPayment: totalOld,
          newTotalPayment: totalNew,
          loanTermDiff: Math.abs(nOld - nNew),
          oldTermMonths: nOld,
          newTermMonths: nNew,
          isValid: true
      });
  };

  const formatCurrency = (val: number) => {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
  };

  const formatNumber = (val: number) => {
      return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(val);
  };

  return (
    <div className="bg-white rounded-lg shadow-[0px_4px_8px_rgba(0,0,0,0.1)] overflow-hidden border border-[#D6D6D6]">
        <div className="p-8 pb-5">
            <h2 className="text-[28px] font-semibold text-[#191919] mb-2">Student Loan Refinance Calculator</h2>
            <p className="text-[18px] text-[#4C4C4C] mb-4">Refinancing your student loan can reduce both your monthly payments and total repayment</p>
            <p className="text-[12px] text-[#4C4C4C]">Last updated: July. 17, 2025</p>
        </div>

        <div className="flex flex-col md:flex-row p-6 gap-8">
            {/* Left Column: Inputs */}
            <div className="w-full md:w-[350px] flex flex-col gap-6">
                
                {/* Current Loan */}
                <div className="bg-white p-4 rounded-lg border border-[#BDBDBD] flex flex-col gap-4">
                    <h3 className="text-[16px] font-semibold text-[#4C4C4C]">Current loan</h3>
                    
                    <div className="bg-white border border-[#BDBDBD] rounded-md h-[54px] flex items-center px-4 gap-2">
                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d={svgPaths.p2c6ed480} fill="#191919"/></svg>
                        <div className="flex-grow flex flex-col justify-center">
                            <label className="text-[12px] text-[#787878]">Remaining balance</label>
                            <input 
                                type="number" 
                                value={balance} 
                                onChange={(e) => setBalance(Number(e.target.value))}
                                className="w-full outline-none text-[14px] text-[#191919] font-semibold"
                            />
                        </div>
                    </div>

                    <div className="bg-white border border-[#BDBDBD] rounded-md h-[54px] flex items-center px-4 gap-2">
                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d={svgPaths.p2c6ed480} fill="#191919"/></svg>
                        <div className="flex-grow flex flex-col justify-center">
                            <label className="text-[12px] text-[#787878]">Monthly payment</label>
                            <input 
                                type="number" 
                                value={currentPayment} 
                                onChange={(e) => setCurrentPayment(Number(e.target.value))}
                                className="w-full outline-none text-[14px] text-[#191919] font-semibold"
                            />
                        </div>
                    </div>

                    <div className="bg-white border border-[#BDBDBD] rounded-md h-[54px] flex items-center px-4 gap-2">
                        <div className="flex-grow flex flex-col justify-center">
                            <label className="text-[12px] text-[#787878]">Interest rate (%)</label>
                            <input 
                                type="number" 
                                value={currentRate} 
                                onChange={(e) => setCurrentRate(Number(e.target.value))}
                                className="w-full outline-none text-[14px] text-[#191919] font-semibold"
                            />
                        </div>
                    </div>
                </div>

                {/* New Loan */}
                <div className="bg-white p-4 rounded-lg border border-[#BDBDBD] flex flex-col gap-4">
                    <h3 className="text-[16px] font-semibold text-[#4C4C4C]">New loan</h3>
                    
                    <div className="bg-white border border-[#BDBDBD] rounded-md h-[54px] flex items-center px-4 gap-2">
                         <div className="flex-grow flex flex-col justify-center">
                            <label className="text-[12px] text-[#787878]">Loan term (years)</label>
                            <input 
                                type="number" 
                                value={newTermYears} 
                                onChange={(e) => setNewTermYears(Number(e.target.value))}
                                className="w-full outline-none text-[14px] text-[#191919] font-semibold"
                            />
                        </div>
                    </div>

                    <div className="bg-white border border-[#BDBDBD] rounded-md h-[54px] flex items-center px-4 gap-2">
                         <div className="flex-grow flex flex-col justify-center">
                            <label className="text-[12px] text-[#787878]">Interest rate (%)</label>
                            <input 
                                type="number" 
                                value={newRate} 
                                onChange={(e) => setNewRate(Number(e.target.value))}
                                className="w-full outline-none text-[14px] text-[#191919] font-semibold"
                            />
                        </div>
                    </div>
                </div>

                {/* Extra Costs */}
                <div className="bg-[#E8F3FB] rounded-lg p-4">
                     <button onClick={() => setIsExpanded(!isExpanded)} className="w-full flex items-center justify-between mb-2">
                         <span className="text-[14px] font-semibold text-[#383838]">Are There Any Extra Costs</span>
                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                             <path d={svgPaths.p21cc2100} fill="#919191"/>
                         </svg>
                     </button>

                     {isExpanded && (
                         <div className="flex flex-col gap-3 mt-2">
                             <label className="flex items-center gap-2 cursor-pointer">
                                 <input type="checkbox" className="w-4 h-4 accent-[#106197]" checked={fees.origination} onChange={e => setFees({...fees, origination: e.target.checked})} />
                                 <span className="text-[14px] text-[#383838]">Origination or application fees</span>
                             </label>
                             <label className="flex items-center gap-2 cursor-pointer">
                                 <input type="checkbox" className="w-4 h-4 accent-[#106197]" checked={fees.late} onChange={e => setFees({...fees, late: e.target.checked})} />
                                 <span className="text-[14px] text-[#383838]">Late or servicing fees (rare, but possible)</span>
                             </label>
                             <label className="flex items-center gap-2 cursor-pointer">
                                 <input type="checkbox" className="w-4 h-4 accent-[#106197]" checked={fees.prepayment} onChange={e => setFees({...fees, prepayment: e.target.checked})} />
                                 <span className="text-[14px] text-[#383838]">Prepayment penalties on your current loan</span>
                             </label>
                             
                             <div className="border-t border-[#D5D5D5] my-2"></div>
                             
                             <div className="flex gap-2">
                                 <div className="w-6 h-6 shrink-0 relative">
                                     <svg width="27" height="27" viewBox="0 0 27 27" fill="none">
                                         <path d={svgPaths.pb2bd080} fill="#09553D"/>
                                         <path d={svgPaths.p27ec0a80} fill="#09553D"/>
                                         <path d={svgPaths.p143f0f00} fill="#09553D"/>
                                         <path d={svgPaths.p399cf200} fill="#09553D"/>
                                         <path d={svgPaths.p230ed400} fill="#09553D"/>
                                         <path d={svgPaths.p38c00c00} fill="#09553D"/>
                                         <path d={svgPaths.p181a9192} fill="#09553D"/>
                                         <path fillRule="evenodd" clipRule="evenodd" d={svgPaths.p27e27200} fill="#09553D"/>
                                     </svg>
                                 </div>
                                 <p className="text-[12px] text-[#4C4C4C]">
                                     <span className="font-semibold">Tip: </span>Always review the full loan offer details before applying to avoid any surprises.
                                 </p>
                             </div>
                         </div>
                     )}
                </div>
            </div>

            {/* Right Column: Results */}
            <div className="w-full bg-[#F7FCFB] border border-[#D5D5D5] rounded-lg p-4 flex flex-col gap-4">
                {!results.isValid ? (
                    <div className="text-red-500 font-semibold text-center py-10">
                        Current Monthly Payment is too low to cover interest. The loan will never be paid off. Please increase payment amount.
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-center">
                            <span className="text-[14px] text-[#383838]">New Total Payment</span>
                            <span className="text-[24px] font-semibold text-[#191919]">{formatCurrency(results.newTotalPayment)}</span>
                        </div>
                        
                        <div className="h-px bg-[#D5D5D5] w-full"></div>
                        
                        <div className="space-y-3">
                             <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">Loan amount</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{formatCurrency(balance)}</span>
                             </div>
                             <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">Old loan term (months)</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{formatNumber(results.oldTermMonths)}</span>
                             </div>
                             <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">New loan term (months)</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{results.newTermMonths}</span>
                             </div>
                             <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">New Monthly Payment</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{formatCurrency(results.newMonthlyPayment)}</span>
                             </div>
                              <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">Monthly Payment Difference</span>
                                 <span className={`text-[16px] font-semibold text-right ${results.monthlyDifference > 0 ? 'text-[#0E8806]' : 'text-red-600'}`}>
                                    {results.monthlyDifference > 0 ? '-' : '+'}{formatCurrency(Math.abs(results.monthlyDifference))} ({formatNumber(Math.abs(results.monthlyDiffPercent))}%)
                                 </span>
                             </div>
                              <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">Interest rate difference</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{(currentRate - newRate).toFixed(2)}%</span>
                             </div>
                             <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">Old total interest</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{formatCurrency(results.oldTotalInterest)}</span>
                             </div>
                              <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">New total interest</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{formatCurrency(results.newTotalInterest)}</span>
                             </div>
                             <div className="flex justify-between">
                                 <span className="text-[14px] text-[#383838]">Total Interest Difference</span>
                                 <span className="text-[16px] font-semibold text-[#191919] text-right">{formatCurrency(results.totalInterestDiff)}</span>
                             </div>
                        </div>

                        <div className="h-px bg-[#D5D5D5] w-full my-2"></div>
                        
                        <p className="text-[14px] text-[#383838]">By refinancing you will</p>

                        <div className="bg-white rounded shadow-sm p-4 border border-[#D6D6D6] relative overflow-hidden">
                            {/* Confetti or decoration logic could go here */}
                            <div className="relative z-10">
                                <p className="text-[14px] text-[#191919]">
                                    Pay <span className="text-[#0E8806] font-semibold">{formatCurrency(Math.abs(results.monthlyDifference))}</span> {results.monthlyDifference > 0 ? 'less' : 'more'} each month
                                </p>
                                <p className="text-[14px] text-[#191919] mt-1">
                                    Spend <span className="text-[#0E8806] font-semibold">{formatCurrency(Math.abs(results.totalInterestDiff))}</span> {results.totalInterestDiff > 0 ? 'less' : 'more'} over the lifetime of the loan
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>

        {/* Promotion Banner */}
        <div className="p-6 pt-0">
            <div className="bg-[#F7FCFB] border border-[#E8E8E8] rounded-md shadow-sm p-4 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-[#E0F2F1] rounded-full flex items-center justify-center text-[#09553D]">
                         <svg width="28" height="34" viewBox="0 0 28 34" fill="none">
                            <g id="ic">
                              <path d={svgPaths.p6579200} fill="#09553D" />
                              <path d={svgPaths.p13b5d000} fill="#09553D" />
                              <path d={svgPaths.p27c8b00} fill="#09553D" />
                              <path clipRule="evenodd" d={svgPaths.p378a5e00} fill="#09553D" fillRule="evenodd" />
                            </g>
                         </svg>
                     </div>
                     <div>
                         <p className="text-[16px] font-semibold text-[#383838]">We Found You a Lower Rate!</p>
                         <p className="text-[14px] text-[#4C4C4C]">Based on your info, you could qualify for a reduced interest option</p>
                     </div>
                 </div>
                 <button 
                     onClick={() => onShowRelevantOffers?.(balance, newTermYears, newRate)}
                     className="flex items-center gap-1 text-[#09553D] font-semibold text-[16px] hover:underline"
                 >
                     View Lower Offers
                     <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="rotate-180">
                        <path d={svgPaths.p26a0900} fill="#09553D"/>
                     </svg>
                 </button>
            </div>
        </div>

        <div className="bg-white p-4 text-center border-t border-[#D6D6D6]">
            <p className="text-[14px] text-[#4C4C4C]">This calculator provides general estimates only and does not constitute financial advice.</p>
        </div>
    </div>
  );
}
