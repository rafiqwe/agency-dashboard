import React from "react";
import {
  FiCalendar,
  FiX,
  FiLoader,
  FiCheckCircle,
  FiBriefcase,
  FiDollarSign,
  FiMail,
  FiCheck,
  FiCopy,
  FiPhone,
} from "react-icons/fi";

import type { ContactSubmission } from "../dashboard/ContactsTable";

interface ContactSlideOverDrawerProps {
  setSelectedId: (id: string | null) => void;
  selectedContact: ContactSubmission;
  toggleStatus: (id: string) => void | Promise<void>;
  isUpdatingStatus?: boolean;
  copiedField: string | null;
  handleCopy: (value: string, key: string) => void;
}

const ContactSlideOverDrawer = ({
  setSelectedId,
  selectedContact,
  toggleStatus,
  isUpdatingStatus = false,
  copiedField,
  handleCopy,
}: ContactSlideOverDrawerProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px]"
      onClick={() => setSelectedId(null)}
    >
      <div
        className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-[#EBEBEB] flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Drawer Header */}
          <div className="px-6 py-5 border-b border-[#F0F0F0] flex items-start justify-between gap-4 sticky top-0 bg-white z-10">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  {selectedContact.fullName}
                </h2>
                <span className="text-xs font-mono text-[#64748B] bg-[#F5F5F5] px-2 py-0.5 rounded-md border border-[#EBEBEB]">
                  {selectedContact.id}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1.5">
                <FiCalendar className="w-3.5 h-3.5" />
                <span>Submitted {selectedContact.createdAt}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              aria-label="Close details"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-6 space-y-6">
            {/* Status Bar */}
            <div className="flex items-center justify-between bg-[#FAFAFA] border border-[#EBEBEB] rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#64748B]">
                  Status:
                </span>
                {selectedContact.status === "Processing" ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B82F6]">
                    <FiLoader className="w-4 h-4" />
                    Processing
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22C55E]">
                    <FiCheckCircle className="w-4 h-4" />
                    Completed
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={isUpdatingStatus}
                onClick={() => toggleStatus(selectedContact.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0F172A] text-white hover:bg-[#1E293B] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {isUpdatingStatus
                  ? "Updating..."
                  : selectedContact.status === "Processing"
                    ? "Mark as Completed"
                    : "Reopen as Processing"}
              </button>
            </div>

            {/* Contact Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA]">
                <span className="text-xs text-[#64748B] flex items-center gap-1.5">
                  <FiBriefcase className="w-3.5 h-3.5" />
                  Company Name
                </span>
                <p className="text-sm font-medium text-[#0F172A] mt-1">
                  {selectedContact.companyName}
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA]">
                <span className="text-xs text-[#64748B] flex items-center gap-1.5">
                  <FiDollarSign className="w-3.5 h-3.5" />
                  Budget
                </span>
                <p className="text-sm font-mono font-medium text-[#0F172A] mt-1">
                  {selectedContact.budget}
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] sm:col-span-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs text-[#64748B] flex items-center gap-1.5">
                    <FiMail className="w-3.5 h-3.5" />
                    Email
                  </span>
                  <a
                    href={`mailto:${selectedContact.email}`}
                    className="text-sm font-medium text-[#0F172A] hover:underline mt-1 block truncate"
                  >
                    {selectedContact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(selectedContact.email, "email")}
                  className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-white border border-transparent hover:border-[#EBEBEB] transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedField === "email" ? (
                    <FiCheck className="w-4 h-4 text-[#22C55E]" />
                  ) : (
                    <FiCopy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-3.5 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] sm:col-span-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs text-[#64748B] flex items-center gap-1.5">
                    <FiPhone className="w-3.5 h-3.5" />
                    Phone
                  </span>
                  <a
                    href={`tel:${selectedContact.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-mono font-medium text-[#0F172A] hover:underline mt-1 block"
                  >
                    {selectedContact.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(selectedContact.phone, "phone")}
                  className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-white border border-transparent hover:border-[#EBEBEB] transition-colors cursor-pointer"
                  title="Copy phone"
                >
                  {copiedField === "phone" ? (
                    <FiCheck className="w-4 h-4 text-[#22C55E]" />
                  ) : (
                    <FiCopy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Service Needed */}
            <div>
              <h3 className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                Service Needed
              </h3>
              <div className="flex flex-wrap gap-2 mt-2.5">
                {selectedContact.servicesNeeded.map((service) => (
                  <span
                    key={service}
                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-[#0F172A] text-white"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Full Project Details */}
            <div>
              <h3 className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                Project Details
              </h3>
              <div className="mt-2.5 p-4 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] text-sm text-[#1E293B] leading-relaxed whitespace-pre-wrap">
                {selectedContact.projectDetails}
              </div>
            </div>

            {/* Privacy Policy Consent */}
            <div className="text-xs text-[#64748B] flex items-center gap-2">
              <FiCheckCircle className="w-4 h-4 text-[#22C55E]" />
              <span>Client agreed to the Privacy Policy</span>
            </div>
          </div>
        </div>

        {/* Drawer Footer Quick Actions */}
        <div className="px-6 py-4 border-t border-[#F0F0F0] bg-[#FAFAFA] flex items-center gap-3 sticky bottom-0">
          <a
            href={`mailto:${selectedContact.email}?subject=${encodeURIComponent(
              `Re: Project Inquiry from ${selectedContact.companyName}`,
            )}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors"
          >
            <FiMail className="w-4 h-4" />
            <span>Reply via Email</span>
          </a>
          <a
            href={`tel:${selectedContact.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white text-[#0F172A] border border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors"
          >
            <FiPhone className="w-4 h-4" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactSlideOverDrawer;
