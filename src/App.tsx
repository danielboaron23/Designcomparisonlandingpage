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

  return (
    <div className="min-h-screen bg-[#EEEEEE] font-['Hurme_Geometric_Sans_3',sans-serif]">
      <Header onFilterChange={setFilters} />
      
      <main className="max-w-[1440px] mx-auto px-4 xl:px-[112px] py-8 flex flex-col xl:flex-row items-start gap-[25px] justify-center">
        {/* Left Column */}
        <div className="w-full xl:w-[884px] flex flex-col gap-12">
             {/* Comparison Listings */}
             <LenderList filters={filters} />
             
             {/* Calculator */}
             <Calculator />
        </div>

        {/* Right Sidebar */}
        <Sidebar />
      </main>
    </div>
  );
}
