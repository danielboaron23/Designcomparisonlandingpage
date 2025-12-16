import React, { useState } from 'react';
import { Header } from './components/Header';
import { LenderList } from './components/LenderList';
import { Sidebar } from './components/Sidebar';
import { Calculator } from './components/Calculator';

export default function App() {
  const [filters, setFilters] = useState<{
    amount: string | null;
    credit: string | null;
    term: string | null;
    apr: string | null;
  }>({
    amount: null,
    credit: null,
    term: null,
    apr: null
  });

  const handleShowRelevantOffers = (amount: number, termYears: number, apr: number) => {
    // 1. Map Amount
    let amountStr = '';
    if (amount >= 1000 && amount <= 4999) amountStr = '$1,000 - $4,999';
    else if (amount >= 5000 && amount <= 9999) amountStr = '$5,000 - $9,999';
    else if (amount >= 10000 && amount <= 19999) amountStr = '$10,000 - $19,999';
    else if (amount >= 20000 && amount <= 49999) amountStr = '$20,000 - $49,999';
    else if (amount >= 50000) amountStr = '$50,000+';

    // 2. Map Term (Months)
    const months = termYears * 12;
    let termStr = '';
    if (months >= 12 && months <= 24) termStr = '12 - 24 Months';
    else if (months > 24 && months <= 48) termStr = '24 - 48 Months';
    else if (months > 48 && months <= 60) termStr = '48 - 60 Months';
    else if (months > 60) termStr = '60+ Months';

    // 3. Map APR
    let aprStr = '';
    if (apr < 7) aprStr = 'Below 7%';
    else if (apr >= 7 && apr <= 15) aprStr = '7% - 15%';
    else if (apr > 15 && apr <= 25) aprStr = '15% - 25%';
    else if (apr > 25) aprStr = 'Above 25%';

    setFilters({
      amount: amountStr || null,
      credit: null, // Keep existing or reset? Plan implies showing relevant offers, maybe keeping credit is safer, but spec said "reset" isn't explicitly mentioned so we'll just set these fields.
      term: termStr || null,
      apr: aprStr || null
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#EEEEEE] font-['Hurme_Geometric_Sans_3',sans-serif]">
      <Header onFilterChange={setFilters} />
      
      <main className="max-w-[1440px] mx-auto px-4 xl:px-[112px] py-8 flex flex-col xl:flex-row items-start gap-[25px] justify-center">
        {/* Left Column */}
        <div className="w-full xl:w-[884px] flex flex-col gap-12">
             {/* Comparison Listings */}
             <LenderList filters={filters} />
             
             {/* Calculator */}
             <Calculator onShowRelevantOffers={handleShowRelevantOffers} />
        </div>

        {/* Right Sidebar */}
        <Sidebar />
      </main>
    </div>
  );
}
