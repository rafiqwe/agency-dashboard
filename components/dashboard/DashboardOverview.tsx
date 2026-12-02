"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMessageSquare,
  FiUsers,
} from "react-icons/fi";
import ContactsTable from "@/components/dashboard/ContactsTable";
import useContact from "@/hooks/use-contact";
import useSubscribers from "@/hooks/use-subscribers";

const DashboardOverview = () => {
  const { contacts, isLoading: loadingContacts } = useContact();
  const { subscribers, isLoading: loadingSubscribers } = useSubscribers();

  const contactStats = useMemo(() => {
    const total = contacts.length;
    const processing = contacts.filter((c) => c.status === "Processing").length;
    const completed = contacts.filter((c) => c.status === "Completed").length;
    const completionRate =
      total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, processing, completed, completionRate };
  }, [contacts]);

  const subscriberStats = useMemo(() => {
    const total = subscribers.length;
    const active = subscribers.filter((s) => s.status === "Active").length;
    return { total, active };
  }, [subscribers]);

  const serviceDemand = useMemo(() => {
    const counts = new Map<string, number>();
    for (const contact of contacts) {
      for (const service of contact.servicesNeeded) {
        counts.set(service, (counts.get(service) ?? 0) + 1);
      }
    }
    const sorted = Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
    const maxCount = sorted[0]?.count ?? 1;
    return sorted.map((item) => ({
      ...item,
      percent: Math.round((item.count / maxCount) * 100),
    }));
  }, [contacts]);

  const recentContacts = useMemo(() => contacts.slice(0, 4), [contacts]);

  return (
    <div className="w-full max-w-7xl mx-auto pb-12 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] mt-1">
            Dashboard Overview
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Monitor incoming client inquiries, requested services, and
            newsletter growth.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dashboard/subscribers"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white text-[#0F172A] border border-[#E5E5E5] hover:bg-[#FAFAFA] transition-colors"
          >
            <FiMail className="w-4 h-4 text-[#64748B]" />
            <span>Subscribers</span>
          </Link>
          <Link
            href="/dashboard/contacts"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors"
          >
            <span>Manage Contacts</span>
            <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Key Metrics
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Total Contacts */}
          <Link
            href="/dashboard/contacts"
            className="group bg-[#FAFAFA] hover:bg-white rounded-2xl border border-[#EBEBEB] hover:border-[#D4D4D4] p-5 flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#525252]">
                Total Contacts
              </span>
              <span className="w-9 h-9 rounded-xl bg-white border border-[#EBEBEB] flex items-center justify-center text-[#0F172A]">
                <FiMessageSquare className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="text-3xl font-semibold font-mono text-[#0F172A]">
                {loadingContacts ? "—" : contactStats.total}
              </p>
              <p className="text-xs text-[#64748B] mt-1.5 flex items-center justify-between">
                <span>From website form</span>
                <FiArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0F172A]" />
              </p>
            </div>
          </Link>

          {/* Processing Inquiries */}
          <Link
            href="/dashboard/contacts"
            className="group bg-[#FAFAFA] hover:bg-white rounded-2xl border border-[#EBEBEB] hover:border-[#D4D4D4] p-5 flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#525252]">
                Processing
              </span>
              <span className="w-9 h-9 rounded-xl bg-white border border-[#EBEBEB] flex items-center justify-center text-[#0F172A]">
                <FiClock className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="text-3xl font-semibold font-mono text-[#3B82F6]">
                {loadingContacts ? "—" : contactStats.processing}
              </p>
              <p className="text-xs text-[#64748B] mt-1.5">
                Awaiting follow-up
              </p>
            </div>
          </Link>

          {/* Completed */}
          <Link
            href="/dashboard/contacts"
            className="group bg-[#FAFAFA] hover:bg-white rounded-2xl border border-[#EBEBEB] hover:border-[#D4D4D4] p-5 flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#525252]">
                Completed
              </span>
              <span className="w-9 h-9 rounded-xl bg-white border border-[#EBEBEB] flex items-center justify-center text-[#0F172A]">
                <FiCheckCircle className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="text-3xl font-semibold font-mono text-[#22C55E]">
                {loadingContacts ? "—" : contactStats.completed}
              </p>
              <p className="text-xs text-[#64748B] mt-1.5">
                {contactStats.completionRate}% completion rate
              </p>
            </div>
          </Link>

          {/* Total Subscribers */}
          <Link
            href="/dashboard/subscribers"
            className="group bg-[#FAFAFA] hover:bg-white rounded-2xl border border-[#EBEBEB] hover:border-[#D4D4D4] p-5 flex flex-col justify-between transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#525252]">
                Total Subscribers
              </span>
              <span className="w-9 h-9 rounded-xl bg-white border border-[#EBEBEB] flex items-center justify-center text-[#0F172A]">
                <FiUsers className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-6">
              <p className="text-3xl font-semibold font-mono text-[#0F172A]">
                {loadingSubscribers ? "—" : subscriberStats.total}
              </p>
              <p className="text-xs text-[#64748B] mt-1.5 flex items-center justify-between">
                <span>{subscriberStats.active} active on mailing list</span>
                <FiArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0F172A]" />
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Secondary Insights Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Service Demand Breakdown */}
        <div className="lg:col-span-2 rounded-2xl border border-[#EBEBEB] bg-white p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Most Requested Services
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Based on recent website contact form selections
              </p>
            </div>
            <span className="text-xs font-mono text-[#64748B] bg-[#FAFAFA] border border-[#EBEBEB] px-2.5 py-1 rounded-lg">
              Top 4
            </span>
          </div>

          {serviceDemand.length === 0 ? (
            <p className="text-xs text-[#64748B] py-4">
              {loadingContacts
                ? "Loading service demand..."
                : "No contact submissions yet."}
            </p>
          ) : (
            <div className="space-y-3.5">
              {serviceDemand.map((service) => (
                <div key={service.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#1E293B]">
                      {service.name}
                    </span>
                    <span className="font-mono text-[#64748B]">
                      {service.count}{" "}
                      {service.count === 1 ? "request" : "requests"}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F172A]"
                      style={{ width: `${service.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions Card */}
        <div className="rounded-2xl border border-[#EBEBEB] bg-[#FAFAFA] p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Quick Actions
            </h3>
            <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
              Jump directly into pending client inquiries or export your
              newsletter list.
            </p>
          </div>

          <div className="space-y-2.5">
            <Link
              href="/dashboard/contacts"
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-[#EBEBEB] hover:border-[#D4D4D4] text-sm font-medium text-[#0F172A] transition-colors"
            >
              <span>Review Pending Leads</span>
              <FiArrowUpRight className="w-4 h-4 text-[#64748B]" />
            </Link>
            <Link
              href="/dashboard/subscribers"
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-[#EBEBEB] hover:border-[#D4D4D4] text-sm font-medium text-[#0F172A] transition-colors"
            >
              <span>Export Subscribers CSV</span>
              <FiArrowUpRight className="w-4 h-4 text-[#64748B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Messages Table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-[#0F172A]">
              Recent Messages
            </h2>
            <span className="text-xs font-mono text-[#64748B] bg-[#FAFAFA] border border-[#EBEBEB] px-2 py-0.5 rounded-md">
              Latest 4
            </span>
          </div>
          <Link
            href="/dashboard/contacts"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#0F172A] hover:underline"
          >
            <span>View all</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ContactsTable submissions={recentContacts} />
      </section>
    </div>
  );
};

export default DashboardOverview;
