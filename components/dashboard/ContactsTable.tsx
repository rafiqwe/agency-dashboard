import React from "react";
import { FiCheckCircle, FiLoader } from "react-icons/fi";

export type ContactStatus = "Processing" | "Completed";

export type ServiceType =
  | "Web Development"
  | "App Development"
  | "MVP Development"
  | "UI/UX Design"
  | "Other";

export interface ContactSubmission {
  id: string;
  status: ContactStatus;
  fullName: string;
  email: string;
  companyName: string;
  phone: string;
  budget: string;
  servicesNeeded: ServiceType[];
  projectDetails: string;
  createdAt: string;
  onTermAgree: boolean;
}

const DEFAULT_SUBMISSIONS: ContactSubmission[] = [
  {
    id: "1",
    status: "Processing",
    fullName: "John Doe",
    email: "john@acmecorp.com",
    companyName: "Acme Corp",
    phone: "+880170 000 0000",
    budget: "Under 25,000 Tk",
    servicesNeeded: ["Web Development", "UI/UX Design"],
    projectDetails: "Redesigning our agency website with a modern dashboard.",
  },
  {
    id: "2",
    status: "Processing",
    fullName: "Sarah Ahmed",
    email: "sarah@novalabs.io",
    companyName: "Nova Labs",
    phone: "+880171 234 5678",
    budget: "50,000 Tk",
    servicesNeeded: ["Web Development", "MVP Development"],
    projectDetails: "Building an MVP SaaS platform for client onboarding.",
  },
  {
    id: "3",
    status: "Completed",
    fullName: "Rafiq Hasan",
    email: "rafiq@vertexstudio.co",
    companyName: "Vertex Studio",
    phone: "+880181 987 6543",
    budget: "120,000 Tk",
    servicesNeeded: ["Web Development", "MVP Development", "App Development"],
    projectDetails: "Full-stack web and mobile app for booking management.",
  },
  {
    id: "4",
    status: "Processing",
    fullName: "Nadia Karim",
    email: "nadia@oriontech.net",
    companyName: "Orion Tech",
    phone: "+880191 456 7890",
    budget: "75,000 Tk",
    servicesNeeded: ["Web Development", "MVP Development"],
    projectDetails: "E-commerce storefront with custom analytics integration.",
  },
];

interface ContactsTableProps {
  submissions?: ContactSubmission[];
}

const ContactsTable = ({
  submissions = DEFAULT_SUBMISSIONS,
}: ContactsTableProps) => {
  return (
    <>
      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {submissions.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#EBEBEB] bg-white p-4 space-y-3"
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
              {item.servicesNeeded.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium bg-[#f5f5f5] text-[#0f172a] border border-[#f0f0f0]"
                >
                  {service}
                </span>
              ))}
            </div>

            <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
              {item.projectDetails}
            </p>
          </div>
        ))}
      </div>

      {/* Tablet & Desktop Table View */}
      <div className="hidden md:block w-full overflow-x-auto rounded-xl border border-[#F0F0F0] bg-white">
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
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F4F6] bg-white">
            {submissions.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-[#FAFAFA]/70 transition-colors"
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
                        className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium bg-[#f5f5f5] text-[#0f172a] border border-[#f0f0f0]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Project Details */}
                <td
                  className="px-5 py-4 align-middle text-sm text-[#475569] max-w-[240px] truncate"
                  title={item.projectDetails}
                >
                  {item.projectDetails}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ContactsTable;
