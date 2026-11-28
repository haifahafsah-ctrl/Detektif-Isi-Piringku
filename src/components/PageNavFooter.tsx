import React from 'react';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { PageRoute } from '../types';

interface PageNavFooterProps {
  prevRoute?: PageRoute;
  prevLabel?: string;
  nextRoute?: PageRoute;
  nextLabel?: string;
  onBeforeNext?: () => void;
}

export const PageNavFooter: React.FC<PageNavFooterProps> = ({
  prevRoute,
  prevLabel = 'Sebelumnya',
  nextRoute,
  nextLabel = 'Selanjutnya',
  onBeforeNext,
}) => {
  const { navigateTo } = useLearning();

  return (
    <div className="mt-10 pt-6 border-t border-[#DCE6DC] flex flex-wrap items-center justify-between gap-4 no-print">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => navigateTo('beranda')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold text-[#35483C] transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        {prevRoute && (
          <button
            type="button"
            onClick={() => navigateTo(prevRoute)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold text-[#35483C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{prevLabel}</span>
          </button>
        )}
      </div>

      {nextRoute && (
        <button
          type="button"
          onClick={() => {
            if (onBeforeNext) onBeforeNext();
            navigateTo(nextRoute);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
