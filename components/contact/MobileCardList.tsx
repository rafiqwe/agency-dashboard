import React from "react";
import { FiLoader, FiCheckCircle, FiEye } from "react-icons/fi";
import { ContactSubmission } from "../dashboard/ContactsTable";

interface MobileCardListProps {
  filteredContacts: ContactSubmission[];
  setSelectedId: (id: string | null) => void;
}



const MobileCardList = ({
  filteredContacts,
  setSelectedId,
}: MobileCardListProps) => {
  return (
    <div className="md:hidden mt-4 space-y-3">
      {filteredContacts.length === 0 ? (
        <div className="rounded-xl border border-[#F0F0F0] bg-white px-4 py-10 text-center text-sm text-[#64748B]">
          No contact submissions match your current filters.
        </div>
      ) : (
        filteredContacts.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className="rounded-xl border border-[#EBEBEB] bg-white p-4 space-y-3 active:bg-[#FAFAFA] transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F172A] truncate">
                  {item.fullName}
                </p>
                <p className="text-xs text-[#64748B] truncate">{item.email}</p>
              </div>
              {item.status === "Processing" ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B82F6] shrink-0">
                  <FiLoader className="w-3.5 h-3.5" />
                  <span>Processing</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22C55E] shrink-0">
                  <FiCheckCircle className="w-3.5 h-3.5" />
                  <span>Completed</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-[#FAFAFA] rounded-lg p-2.5 border border-[#F0F0F0]">
              <div>
                <span className="text-[#64748B] block">Company</span>
                <span className="font-medium text-[#1E293B]">
                  {item.companyName}
                </span>
              </div>
              <div>
                <span className="text-[#64748B] block">Budget</span>
                <span className="font-mono font-medium text-[#0F172A]">
                  {item.budget}
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-[#64748B] block">Phone</span>
                <span className="font-mono text-[#334155]">{item.phone}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {item.servicesNeeded?.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium bg-[#F5F5F5] text-[#0F172A] border border-[#F0F0F0]"
                >
                  {service}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#F3F4F6]">
              <p className="text-xs text-[#475569] truncate">
                {item.projectDetails}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A] shrink-0">
                <FiEye className="w-3.5 h-3.5" />
                View
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MobileCardList;
