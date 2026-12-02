import React from "react";
import { FiLoader, FiCheckCircle, FiEye } from "react-icons/fi";
import type { ContactSubmission } from "../dashboard/ContactsTable";

export interface ContactTableProps {
  filteredContacts: ContactSubmission[];
  setSelectedId: (id: string | null) => void;
}

const ContactTable = ({
  filteredContacts,
  setSelectedId,
}: ContactTableProps) => {
  return (
    <div className="hidden md:block mt-4 w-full overflow-x-auto rounded-xl border border-[#F0F0F0] bg-white">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Status
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Full Name
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Company Name
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Phone
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Budget
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Service Needed
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
              Project Details
            </th>
            <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap text-right">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F3F4F6] bg-white">
          {filteredContacts.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="px-5 py-12 text-center text-sm text-[#64748B]"
              >
                No contact submissions match your current filters.
              </td>
            </tr>
          ) : (
            filteredContacts.map((item) => (
              <tr
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className="hover:bg-[#FAFAFA] transition-colors cursor-pointer"
              >
                {/* Status */}
                <td className="px-5 py-4 whitespace-nowrap align-middle">
                  {item.status === "Processing" ? (
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#3B82F6]">
                      <FiLoader className="w-4 h-4 shrink-0" />
                      <span>Processing</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#22C55E]">
                      <FiCheckCircle className="w-4 h-4 shrink-0" />
                      <span>Completed</span>
                    </span>
                  )}
                </td>

                {/* Full Name & Email */}
                <td className="px-5 py-4 whitespace-nowrap align-middle">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-[#0F172A]">
                      {item.fullName}
                    </span>
                    <span className="text-xs text-[#64748B] mt-0.5">
                      {item.email}
                    </span>
                  </div>
                </td>

                {/* Company Name */}
                <td className="px-5 py-4 whitespace-nowrap align-middle text-sm font-medium text-[#1E293B]">
                  {item.companyName}
                </td>

                {/* Phone */}
                <td className="px-5 py-4 whitespace-nowrap align-middle text-sm font-mono text-[#334155]">
                  {item.phone}
                </td>

                {/* Budget */}
                <td className="px-5 py-4 whitespace-nowrap align-middle text-sm font-mono font-medium text-[#0F172A]">
                  {item.budget}
                </td>

                {/* Service Needed */}
                <td className="px-5 py-4 whitespace-nowrap align-middle">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.servicesNeeded.map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium bg-[#F5F5F5] text-[#0F172A] border border-[#F0F0F0]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Project Details (preview) */}
                <td
                  className="px-5 py-4 align-middle text-sm text-[#475569] max-w-[220px] truncate"
                  title={item.projectDetails}
                >
                  {item.projectDetails}
                </td>

                {/* View Action */}
                <td className="px-5 py-4 whitespace-nowrap align-middle text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(item.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#0F172A] bg-[#F5F5F5] hover:bg-[#EAEAEA] border border-[#EBEBEB] transition-colors cursor-pointer"
                  >
                    <FiEye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ContactTable;
