import React, { useState, useEffect } from 'react';
import { X, Lock, Check, ChevronLeft, Clock, Loader2 } from 'lucide-react';
import { BestMoneyLogo } from './Header';
import svgPaths from '../imports/svg-itsl6riiej';

interface GetRateModalProps {
  isOpen: boolean;
  onClose: () => void;
  lenderName: string;
  lenderLogoColor: string; // CSS class for logo color
}

type Step = 'intro' | 'loan-details' | 'personal-info' | 'financial-info' | 'review' | 'loading' | 'results' | 'redirect';

export function GetRateModal({ isOpen, onClose, lenderName, lenderLogoColor }: GetRateModalProps) {
  const [step, setStep] = useState<Step>('intro');
  const [progress, setProgress] = useState(1);
  const [loadingMsg, setLoadingMsg] = useState(0);
  
  // Form State
  const [formData, setFormData] = useState({
    purpose: 'Debt consolidation',
    amount: 10000,
    timing: 'Immediately',
    firstName: '',
    lastName: '',
    dob: '',
    email: '',
    phone: '',
    employment: 'Employed full-time',
    income: '',
    creditScore: 'Good (700-749)',
    homeOwner: 'Rent'
  });

  useEffect(() => {
    if (isOpen) {
        setStep('intro');
        setProgress(1);
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === 'loading') {
      const interval = setInterval(() => {
        setLoadingMsg((prev) => (prev + 1) % 3);
      }, 1500);
      
      const timer = setTimeout(() => {
        setStep('results');
      }, 4500);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [step]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 'intro') setStep('loan-details');
    else if (step === 'loan-details') { setStep('personal-info'); setProgress(2); }
    else if (step === 'personal-info') { setStep('financial-info'); setProgress(3); }
    else if (step === 'financial-info') { setStep('review'); setProgress(4); }
  };

  const handleBack = () => {
    if (step === 'personal-info') { setStep('loan-details'); setProgress(1); }
    else if (step === 'financial-info') { setStep('personal-info'); setProgress(2); }
    else if (step === 'review') { setStep('financial-info'); setProgress(3); }
  };

  const handleSubmit = () => {
    setStep('loading');
  };

  const loadingMessages = [
    "Checking your credit profile...",
    "Comparing rates from top lenders...",
    "Preparing your personalized offer..."
  ];

  const renderProgressBar = () => (
    <div className="w-full bg-[#E5E5E5] h-1 rounded-full mt-4 overflow-hidden">
      <div 
        className="h-full bg-[#16CA92] transition-all duration-300 ease-out"
        style={{ width: `${(progress / 4) * 100}%` }}
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center font-['Hurme_Geometric_Sans_3',sans-serif]">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className={`
        relative w-full sm:max-w-[800px] bg-white sm:rounded-[8px] shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto
        animate-in slide-in-from-bottom-10 fade-in duration-300
        ${step === 'results' || step === 'redirect' ? 'bg-[#F7FCFB]' : ''}
      `}>
        
        {/* Header (Hidden on results/redirect) */}
        {!['results', 'redirect', 'loading'].includes(step) && (
          <div className="p-8 pb-0">
            <div className="flex justify-between items-start mb-4">
               <div className={`text-2xl font-bold ${lenderLogoColor}`}>{lenderName}</div>
               <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                 <X size={24} />
               </button>
            </div>

            {step === 'intro' && (
               <div className="text-center mb-8 mt-4">
                  <h2 className="text-[28px] font-semibold text-[#191919] mb-2">Get Your Personalized Rate</h2>
                  <p className="text-[16px] text-[#787878]">It takes 2 minutes and won't affect your credit score</p>
                  <button 
                    onClick={() => setStep('loan-details')}
                    className="mt-8 w-full bg-[#16CA92] hover:bg-[#12a576] text-white text-[16px] font-semibold py-[14px] rounded-[4px] transition-colors"
                  >
                    Get Started
                  </button>
               </div>
            )}

            {step !== 'intro' && (
                <>
                    <div className="flex items-center justify-between mb-2">
                        {step !== 'loan-details' ? (
                            <button onClick={handleBack} className="text-[14px] text-[#787878] hover:text-[#191919] font-medium flex items-center gap-1">
                                <ChevronLeft size={14} /> Back
                            </button>
                        ) : <div></div>}
                        <span className="text-[12px] text-[#16CA92] font-semibold uppercase tracking-wider">Step {progress} of 4</span>
                    </div>
                    {renderProgressBar()}
                </>
            )}
          </div>
        )}

        {/* Step Content */}
        <div className="p-8 pt-6 flex-grow">
          
          {/* STEP 1: LOAN DETAILS */}
          {step === 'loan-details' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
               <h2 className="text-[24px] font-semibold text-[#191919]">Loan Details</h2>
               
               <div className="space-y-2">
                  <label className="block text-[16px] font-medium text-[#191919]">What do you need the loan for?</label>
                  <select 
                    value={formData.purpose}
                    onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                    className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px] text-[16px] text-[#191919] bg-white focus:border-[#16CA92] focus:ring-1 focus:ring-[#16CA92] outline-none appearance-none"
                  >
                      <option>Debt consolidation</option>
                      <option>Home improvement</option>
                      <option>Major purchase</option>
                      <option>Medical expenses</option>
                      <option>Other</option>
                  </select>
               </div>

               <div className="space-y-4">
                  <label className="block text-[16px] font-medium text-[#191919]">How much do you need to borrow?</label>
                  <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#787878]">$</span>
                      <input 
                        type="number"
                        value={formData.amount}
                        onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
                        className="w-full h-[54px] pl-8 pr-4 border border-[#D6D6D6] rounded-[4px] text-[16px] text-[#191919] focus:border-[#16CA92] focus:ring-1 focus:ring-[#16CA92] outline-none"
                      />
                  </div>
                  <input 
                    type="range" 
                    min="5000" 
                    max="100000" 
                    step="1000"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
                    className="w-full accent-[#16CA92] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <p className="text-[12px] text-[#787878]">Typical range: $5,000 - $100,000</p>
               </div>

               <div className="space-y-2">
                   <label className="block text-[16px] font-medium text-[#191919]">When do you need the funds?</label>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                       {['Immediately', 'Within 1-2 weeks', 'Within 1 month', 'No rush'].map((opt) => (
                           <label key={opt} className={`
                              flex items-center px-4 h-[54px] border rounded-[4px] cursor-pointer transition-all
                              ${formData.timing === opt ? 'border-[#16CA92] bg-[#F0FDF9]' : 'border-[#D6D6D6] hover:border-[#16CA92]'}
                           `}>
                               <input 
                                 type="radio" 
                                 name="timing" 
                                 value={opt}
                                 checked={formData.timing === opt}
                                 onChange={(e) => setFormData({...formData, timing: e.target.value})}
                                 className="accent-[#16CA92] w-5 h-5 mr-3"
                               />
                               <span className="text-[14px] text-[#191919] font-medium">{opt}</span>
                           </label>
                       ))}
                   </div>
               </div>

               <button onClick={handleNext} className="w-full bg-[#16CA92] hover:bg-[#12a576] text-white font-semibold h-[54px] rounded-[4px] text-[16px] mt-4">
                   Continue
               </button>

               <div className="flex items-center justify-center gap-6 pt-4">
                   <div className="flex items-center gap-1 text-[#787878]">
                       <Lock size={12} />
                       <span className="text-[12px]">Secure & Encrypted</span>
                   </div>
                   <div className="text-[12px] text-[#16CA92] font-medium">Checking rates won't impact credit score</div>
               </div>
            </div>
          )}

          {/* STEP 2: PERSONAL INFO */}
          {step === 'personal-info' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                <h2 className="text-[24px] font-semibold text-[#191919]">Personal Information</h2>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-[14px] font-medium text-[#191919]">First Name</label>
                        <input type="text" className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px]" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[14px] font-medium text-[#191919]">Last Name</label>
                        <input type="text" className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px]" placeholder="Doe" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[14px] font-medium text-[#191919]">Date of Birth</label>
                    <input type="text" className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px]" placeholder="MM/DD/YYYY" />
                    <p className="text-[12px] text-[#787878]">You must be 18+ years old</p>
                </div>

                <div className="space-y-2">
                    <label className="block text-[14px] font-medium text-[#191919]">Email Address</label>
                    <input type="email" className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px]" placeholder="name@example.com" />
                    <p className="text-[12px] text-[#787878]">We'll send your rate here</p>
                </div>

                <div className="space-y-2">
                    <label className="block text-[14px] font-medium text-[#191919]">Phone Number</label>
                    <input type="tel" className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px]" placeholder="(555) 555-5555" />
                </div>

                <button onClick={handleNext} className="w-full bg-[#16CA92] hover:bg-[#12a576] text-white font-semibold h-[54px] rounded-[4px] text-[16px]">
                   Continue
                </button>
             </div>
          )}

          {/* STEP 3: FINANCIAL INFO */}
          {step === 'financial-info' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                <h2 className="text-[24px] font-semibold text-[#191919]">Financial Information</h2>

                <div className="space-y-2">
                   <label className="block text-[14px] font-medium text-[#191919]">Employment Status</label>
                   <select 
                     className="w-full h-[54px] px-4 border border-[#D6D6D6] rounded-[4px] bg-white"
                     value={formData.employment}
                     onChange={(e) => setFormData({...formData, employment: e.target.value})}
                   >
                       <option>Employed full-time</option>
                       <option>Employed part-time</option>
                       <option>Self-employed</option>
                       <option>Retired</option>
                       <option>Other</option>
                   </select>
                </div>

                <div className="space-y-2">
                   <label className="block text-[14px] font-medium text-[#191919]">Annual Income</label>
                   <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#787878]">$</span>
                      <input type="number" className="w-full h-[54px] pl-8 pr-4 border border-[#D6D6D6] rounded-[4px]" placeholder="50,000" />
                   </div>
                   <p className="text-[12px] text-[#787878]">Before taxes</p>
                </div>

                <div className="space-y-2">
                    <label className="block text-[14px] font-medium text-[#191919]">Credit Score Range</label>
                    <div className="flex flex-wrap gap-2">
                        {['Excellent (750+)', 'Good (700-749)', 'Fair (650-699)', 'Poor (<650)'].map((score) => (
                            <button
                              key={score}
                              onClick={() => setFormData({...formData, creditScore: score})}
                              className={`
                                px-4 py-2 rounded-full text-[14px] border transition-all
                                ${formData.creditScore === score ? 'bg-[#16CA92] text-white border-[#16CA92]' : 'bg-white text-[#4C4C4C] border-[#D6D6D6] hover:border-[#16CA92]'}
                              `}
                            >
                                {score}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[14px] font-medium text-[#191919]">Home Ownership</label>
                    <div className="flex gap-6">
                        {['Own', 'Rent', 'Other'].map((opt) => (
                           <label key={opt} className="flex items-center cursor-pointer">
                               <input 
                                 type="radio" 
                                 name="home" 
                                 checked={formData.homeOwner === opt}
                                 onChange={() => setFormData({...formData, homeOwner: opt})}
                                 className="accent-[#16CA92] w-5 h-5 mr-2" 
                               />
                               <span className="text-[14px] text-[#191919]">{opt}</span>
                           </label>
                        ))}
                    </div>
                </div>

                <button onClick={handleNext} className="w-full bg-[#16CA92] hover:bg-[#12a576] text-white font-semibold h-[54px] rounded-[4px] text-[16px] mt-4">
                   Continue
                </button>
             </div>
          )}

          {/* STEP 4: REVIEW */}
          {step === 'review' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                <h2 className="text-[24px] font-semibold text-[#191919]">Review Your Information</h2>

                <div className="bg-[#F7FCFB] border border-[#D6D6D6] rounded-[8px] p-4 space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-[#D6D6D6]/50">
                        <span className="text-[#787878] text-[14px]">Loan Amount</span>
                        <span className="font-semibold text-[#191919]">${formData.amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-[#D6D6D6]/50">
                        <span className="text-[#787878] text-[14px]">Purpose</span>
                        <span className="font-semibold text-[#191919]">{formData.purpose}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-[#D6D6D6]/50">
                        <span className="text-[#787878] text-[14px]">Credit Score</span>
                        <span className="font-semibold text-[#191919]">{formData.creditScore}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[#787878] text-[14px]">Employment</span>
                        <span className="font-semibold text-[#191919]">{formData.employment}</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-1 w-5 h-5 accent-[#16CA92] shrink-0" defaultChecked />
                        <span className="text-[14px] text-[#4C4C4C] leading-tight">
                            I agree to BestMoney's Terms of Service and Privacy Policy
                        </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-1 w-5 h-5 accent-[#16CA92] shrink-0" defaultChecked />
                        <span className="text-[14px] text-[#4C4C4C] leading-tight">
                            I authorize BestMoney and {lenderName} to check my credit
                        </span>
                    </label>
                </div>

                <button onClick={handleSubmit} className="w-full bg-[#49665D] hover:bg-[#3a524a] text-white font-semibold h-[54px] rounded-[4px] text-[18px] shadow-lg mt-2">
                   Get My Rate
                </button>

                <p className="text-center text-[12px] text-[#787878]">
                    By clicking 'Get My Rate', you agree to a soft credit check that won't affect your credit score.
                </p>
             </div>
          )}

          {/* LOADING */}
          {step === 'loading' && (
              <div className="flex flex-col items-center justify-center py-12 space-y-6 animate-in fade-in duration-500">
                  <Loader2 size={64} className="text-[#16CA92] animate-spin" />
                  <div className="text-center space-y-2">
                      <h2 className="text-[24px] font-semibold text-[#191919]">Finding your personalized rate...</h2>
                      <p className="text-[16px] text-[#49665D] h-[24px] transition-all duration-300">
                          {loadingMessages[loadingMsg]}
                      </p>
                  </div>
              </div>
          )}

          {/* RESULTS */}
          {step === 'results' && (
              <div className="animate-in zoom-in-95 fade-in duration-500">
                  <div className="text-center mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E8F5F1] rounded-full mb-4">
                          <Check size={32} className="text-[#16CA92]" />
                      </div>
                      <h2 className="text-[32px] font-bold text-[#191919]">Congratulations!</h2>
                      <p className="text-[18px] text-[#4C4C4C]">Here is your personalized offer from <span className={`font-bold ${lenderLogoColor}`}>{lenderName}</span></p>
                  </div>

                  <div className="bg-white rounded-[8px] shadow-xl border-t-4 border-[#16CA92] p-8 mb-6 relative overflow-hidden">
                       <div className="absolute top-4 right-4 flex items-center gap-1 text-[#09553D] bg-[#E0F2F1] px-3 py-1 rounded-full text-[12px] font-medium">
                           <Clock size={12} />
                           Rate locked for 30 days
                       </div>

                       <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-4">
                           <div>
                               <div className="text-[48px] font-bold text-[#16CA92] leading-none mb-1">6.99%<span className="text-[20px] text-[#787878] font-normal ml-1">APR</span></div>
                               <div className="text-[24px] font-semibold text-[#191919]">$193<span className="text-[16px] text-[#787878] font-normal">/month</span></div>
                           </div>
                           <div className="h-[50px] w-px bg-[#D6D6D6] hidden md:block"></div>
                           <div className="space-y-1">
                               <div className="text-[16px] text-[#4C4C4C]">Total loan: <span className="font-semibold text-[#191919]">${formData.amount.toLocaleString()}</span></div>
                               <div className="text-[16px] text-[#4C4C4C]">Loan term: <span className="font-semibold text-[#191919]">60 months</span></div>
                           </div>
                       </div>

                       <div className="mt-6 pt-6 border-t border-[#D6D6D6]">
                           <div className="bg-[#F0FDF9] border border-[#16CA92]/20 rounded-[4px] p-3 flex items-center justify-center gap-2 mb-4">
                               <span className="text-[#09553D] text-[14px] font-semibold">You could save $1,450 compared to average</span>
                           </div>
                           <div className="grid grid-cols-2 gap-3">
                               {['No origination fees', 'Early payoff with no penalty', 'Flexible payment options', '24/7 customer support'].map(item => (
                                   <div key={item} className="flex items-center gap-2">
                                       <div className="bg-[#16CA92] rounded-full p-0.5"><Check size={10} className="text-white" /></div>
                                       <span className="text-[14px] text-[#4C4C4C]">{item}</span>
                                   </div>
                               ))}
                           </div>
                       </div>
                  </div>

                  <div className="space-y-3">
                      <button 
                        onClick={() => setStep('redirect')}
                        className="w-full bg-[#16CA92] hover:bg-[#12a576] text-white font-bold text-[18px] h-[64px] rounded-[8px] shadow-lg transition-transform active:scale-[0.98]"
                      >
                          Continue Application with {lenderName}
                      </button>
                      <button onClick={onClose} className="w-full bg-transparent border-2 border-[#16CA92] text-[#16CA92] font-semibold text-[16px] h-[54px] rounded-[8px] hover:bg-[#F0FDF9]">
                          Compare Other Offers
                      </button>
                  </div>

                  <div className="flex justify-center gap-6 mt-6">
                       <div className="flex items-center gap-1 text-[#14A000] text-[12px] font-medium">
                           <Check size={14} />
                           Your credit score: Not affected
                       </div>
                       <div className="text-[#787878] text-[12px]">
                           Rate expires in: 29 days, 23 hours
                       </div>
                  </div>
              </div>
          )}

          {/* REDIRECT */}
          {step === 'redirect' && (
              <div className="flex flex-col items-center justify-center py-12 space-y-6 animate-in fade-in duration-500">
                  <Loader2 size={48} className="text-[#16CA92] animate-spin" />
                  <div className="text-center space-y-2">
                      <h2 className="text-[24px] font-semibold text-[#191919]">Redirecting you to {lenderName}...</h2>
                      <p className="text-[16px] text-[#787878]">You'll be taken to their secure site to complete your application</p>
                  </div>
                  <div className="w-[200px] h-1 bg-[#E5E5E5] rounded-full overflow-hidden">
                      <div className="h-full bg-[#16CA92] animate-[pulse_1.5s_ease-in-out_infinite] w-full"></div>
                  </div>
              </div>
          )}

        </div>
      </div>
    </div>
  );
}
