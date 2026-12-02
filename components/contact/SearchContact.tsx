import React from "react";
import { FiSearch } from "react-icons/fi";
import type { ContactStatus, ServiceType } from "../dashboard/ContactsTable";

interface SearchContactProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  statusFilter: "All" | ContactStatus;
  setStatusFilter: (value: "All" | ContactStatus) => void;
  SERVICES: ServiceType[];
  serviceFilter: "All" | ServiceType;
  setServiceFilter: (value: "All" | ServiceType) => void;
}

const SearchContact = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  SERVICES,
  setServiceFilter,
  serviceFilter,
}: SearchContactProps) => {
  return (
    <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
      {/* Search Input */}
      <div className="relative w-full lg:max-w-sm">
        <FiSearch className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search name, company, email, phone..."
          className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-[#E5E5E5] bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F172A] transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5">
          {(["All", "Processing", "Completed"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === status
                  ? "bg-[#0F172A] text-white"
                  : "bg-white text-[#475569] border border-[#E5E5E5] hover:bg-[#FAFAFA]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Service Needed Filter */}
        <select
          value={serviceFilter}
          onChange={(e) =>
            setServiceFilter(e.target.value as "All" | ServiceType)
          }
          className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white text-[#334155] border border-[#E5E5E5] focus:outline-none focus:border-[#0F172A] cursor-pointer"
        >
          <option value="All">All Services</option>
          {SERVICES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchContact;
