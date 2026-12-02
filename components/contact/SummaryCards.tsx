import React from "react";

interface SummaryCardsProps {
  counts: {
    total: number;
    processing: number;
    completed: number;
  };
}

const SummaryCards = ({ counts }: SummaryCardsProps) => {
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4">
        <span className="text-sm font-medium text-[#525252]">
          Total Inquiries
        </span>
        <h2 className="font-semibold font-mono mt-4 text-2xl text-[#0F172A]">
          {counts.total}
        </h2>
      </div>
      <div className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4">
        <span className="text-sm font-medium text-[#525252]">Processing</span>
        <h2 className="font-semibold font-mono mt-4 text-2xl text-[#3B82F6]">
          {counts.processing}
        </h2>
      </div>
      <div className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4">
        <span className="text-sm font-medium text-[#525252]">Completed</span>
        <h2 className="font-semibold font-mono mt-4 text-2xl text-[#22C55E]">
          {counts.completed}
        </h2>
      </div>
    </div>
  );
};

export default SummaryCards;
