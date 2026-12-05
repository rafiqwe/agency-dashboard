"use client";

import React, { useMemo, useState } from "react";
import {
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiSearch,
  FiSlash,
  FiTrash2,
} from "react-icons/fi";
import useSubscribers from "@/hooks/use-subscribers";

export type SubscriberStatus = "Active" | "Unsubscribed";

export type SubscriberSource =
  | "Footer Form"
  | "Blog"
  | "Landing Page"
  | "Popup";

export interface Subscriber {
  id: string;
  email: string;
  status: SubscriberStatus;
  source: SubscriberSource;
  subscribedAt: string;
}

const SOURCES: SubscriberSource[] = [
  "Footer Form",
  "Blog",
  "Landing Page",
  "Popup",
];

const SubscribersView = () => {
  const {
    subscribers,
    isLoading,
    deleteSubscriber,
    isDeleting,
    updateSubscriberStatus,
    updatingSubscriberId,
  } = useSubscribers();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | SubscriberStatus>(
    "All"
  );
  const [sourceFilter, setSourceFilter] = useState<"All" | SubscriberSource>(
    "All"
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSubscribers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subscribers.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSource =
        sourceFilter === "All" || item.source === sourceFilter;
      const matchesSearch =
        !q ||
        item.email.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      return matchesStatus && matchesSource && matchesSearch;
    });
  }, [subscribers, searchQuery, statusFilter, sourceFilter]);

  const counts = useMemo(() => {
    const active = subscribers.filter((s) => s.status === "Active").length;
    const unsubscribed = subscribers.filter(
      (s) => s.status === "Unsubscribed"
    ).length;
    return { total: subscribers.length, active, unsubscribed };
  }, [subscribers]);

  const toggleStatus = async (id: string) => {
    const current = subscribers.find((item) => item.id === id);
    if (!current) return;
    const nextStatus: SubscriberStatus =
      current.status === "Active" ? "Unsubscribed" : "Active";
    try {
      await updateSubscriberStatus({ id, status: nextStatus });
    } catch (err) {
      console.error("Failed to update subscriber status:", err);
    }
  };

  const removeSubscriber = async (id: string) => {
    try {
      await deleteSubscriber(id);
    } catch (err) {
      console.error("Failed to delete subscriber:", err);
    }
  };

  const handleCopy = (email: string, id: string) => {
    navigator.clipboard?.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleExportCsv = () => {
    const headers = ["ID", "Email", "Status", "Source", "Subscribed At"];
    const rows = filteredSubscribers.map((s) => [
      s.id,
      s.email,
      s.status,
      s.source,
      s.subscribedAt,
    ]);
    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "subscribers.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl pb-12 mx-auto">
        <div className="space-y-2">
          <div className="h-7 w-36 rounded-md bg-[#EAEAEA] animate-pulse" />
          <div className="h-4 w-72 rounded-md bg-[#EAEAEA] animate-pulse" />
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4 space-y-4"
            >
              <div className="h-4 w-28 rounded-md bg-[#EAEAEA] animate-pulse" />
              <div className="h-8 w-16 rounded-md bg-[#EAEAEA] animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl pb-12 mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#0F172A]">Subscribers</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Manage newsletter subscribers and export your mailing list.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filteredSubscribers.length === 0}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#0F172A] text-white hover:bg-[#1E293B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer self-start sm:self-auto"
        >
          <FiDownload className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4">
          <span className="text-sm font-medium text-[#525252]">
            Total Subscribers
          </span>
          <h2 className="font-semibold font-mono mt-4 text-2xl text-[#0F172A]">
            {counts.total}
          </h2>
        </div>
        <div className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4">
          <span className="text-sm font-medium text-[#525252]">Active</span>
          <h2 className="font-semibold font-mono mt-4 text-2xl text-[#22C55E]">
            {counts.active}
          </h2>
        </div>
        <div className="bg-[#FAFAFA] rounded-2xl border border-[#EBEBEB] p-4">
          <span className="text-sm font-medium text-[#525252]">
            Unsubscribed
          </span>
          <h2 className="font-semibold font-mono mt-4 text-2xl text-[#64748B]">
            {counts.unsubscribed}
          </h2>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="relative w-full lg:max-w-sm">
          <FiSearch className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search email or source..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-[#E5E5E5] bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F172A] transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Status Pills */}
          <div className="flex items-center gap-1.5">
            {(["All", "Active", "Unsubscribed"] as const).map((status) => (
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

          {/* Source Filter */}
          <select
            value={sourceFilter}
            onChange={(e) =>
              setSourceFilter(e.target.value as "All" | SubscriberSource)
            }
            className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white text-[#334155] border border-[#E5E5E5] focus:outline-none focus:border-[#0F172A] cursor-pointer"
          >
            <option value="All">All Sources</option>
            {SOURCES.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="md:hidden mt-4 space-y-3">
        {filteredSubscribers.length === 0 ? (
          <div className="rounded-xl border border-[#F0F0F0] bg-white px-4 py-10 text-center text-sm text-[#64748B]">
            No subscribers match your current filters.
          </div>
        ) : (
          filteredSubscribers.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#EBEBEB] bg-white p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <a
                    href={`mailto:${item.email}`}
                    className="text-sm font-medium text-[#0F172A] hover:underline block truncate"
                  >
                    {item.email}
                  </a>
                  <span className="text-xs font-mono text-[#64748B]">
                    {item.id}
                  </span>
                </div>
                {item.status === "Active" ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22C55E] shrink-0">
                    <FiCheckCircle className="w-3.5 h-3.5" />
                    <span>Active</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] shrink-0">
                    <FiSlash className="w-3.5 h-3.5" />
                    <span>Unsubscribed</span>
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center rounded-md px-2.5 py-0.5 font-medium bg-[#F5F5F5] text-[#0F172A] border border-[#F0F0F0]">
                  {item.source}
                </span>
                <span className="font-mono text-[#475569]">
                  {item.subscribedAt}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F3F4F6]">
                <button
                  type="button"
                  onClick={() => handleCopy(item.email, item.id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
                >
                  {copiedId === item.id ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={updatingSubscriberId === item.id}
                    onClick={() => toggleStatus(item.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#0F172A] bg-[#F5F5F5] hover:bg-[#EAEAEA] border border-[#EBEBEB] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {updatingSubscriberId === item.id
                      ? "Updating..."
                      : item.status === "Active"
                        ? "Unsubscribe"
                        : "Resubscribe"}
                  </button>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => removeSubscriber(item.id)}
                    className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#EF4444] hover:bg-[#FEF2F2] disabled:opacity-40 transition-colors cursor-pointer"
                    aria-label={`Remove ${item.email}`}
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Tablet & Desktop Subscribers Table */}
      <div className="hidden md:block mt-4 w-full overflow-x-auto rounded-xl border border-[#F0F0F0] bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
              <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
                Status
              </th>
              <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
                Email
              </th>
              <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
                Source
              </th>
              <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap">
                Subscribed Date
              </th>
              <th className="px-5 py-3.5 text-sm font-medium text-[#1E293B] whitespace-nowrap text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F4F6] bg-white">
            {filteredSubscribers.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-sm text-[#64748B]"
                >
                  No subscribers match your current filters.
                </td>
              </tr>
            ) : (
              filteredSubscribers.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-[#FAFAFA]/70 transition-colors"
                >
                  {/* Status */}
                  <td className="px-5 py-4 whitespace-nowrap align-middle">
                    {item.status === "Active" ? (
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-[#22C55E]">
                        <FiCheckCircle className="w-4 h-4 shrink-0" />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B]">
                        <FiSlash className="w-4 h-4 shrink-0" />
                        <span>Unsubscribed</span>
                      </span>
                    )}
                  </td>

                  {/* Email + ID */}
                  <td className="px-5 py-4 whitespace-nowrap align-middle">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <a
                          href={`mailto:${item.email}`}
                          className="text-sm font-medium text-[#0F172A] hover:underline"
                        >
                          {item.email}
                        </a>
                        <span className="text-xs font-mono text-[#64748B] mt-0.5">
                          {item.id}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.email, item.id)}
                        className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
                        title="Copy email"
                        aria-label={`Copy ${item.email}`}
                      >
                        {copiedId === item.id ? (
                          <FiCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                        ) : (
                          <FiCopy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </td>

                  {/* Source */}
                  <td className="px-5 py-4 whitespace-nowrap align-middle">
                    <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium bg-[#F5F5F5] text-[#0F172A] border border-[#F0F0F0]">
                      {item.source}
                    </span>
                  </td>

                  {/* Subscribed Date */}
                  <td className="px-5 py-4 whitespace-nowrap align-middle text-sm font-mono text-[#475569]">
                    {item.subscribedAt}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4 whitespace-nowrap align-middle text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        disabled={updatingSubscriberId === item.id}
                        onClick={() => toggleStatus(item.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#0F172A] bg-[#F5F5F5] hover:bg-[#EAEAEA] border border-[#EBEBEB] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        {updatingSubscriberId === item.id
                          ? "Updating..."
                          : item.status === "Active"
                            ? "Unsubscribe"
                            : "Resubscribe"}
                      </button>
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => removeSubscriber(item.id)}
                        className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#EF4444] hover:bg-[#FEF2F2] disabled:opacity-40 transition-colors cursor-pointer"
                        title="Remove subscriber"
                        aria-label={`Remove ${item.email}`}
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubscribersView;
