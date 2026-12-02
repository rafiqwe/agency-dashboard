"use client";

import React, { useMemo, useState } from "react";
import type {
  ContactStatus,
  ContactSubmission,
  ServiceType,
} from "./ContactsTable";
import useContact from "@/hooks/use-contact";
import ContactSkeleton from "../contact/ContactSkeleton";
import SearchContact from "../contact/SearchContact";
import SummaryCards from "../contact/SummaryCards";
import ContactTable from "../contact/ContactTable";
import MobileCardList from "../contact/MobileCardList";
import ContactSlideOverDrawer from "../contact/ContactSlideOverDrawer";

export type ContactDetail = ContactSubmission;

const SERVICES: ServiceType[] = [
  "Web Development",
  "App Development",
  "MVP Development",
  "UI/UX Design",
  "Other",
];

const ContactsView = () => {
  const { contacts: fetchedContacts, isLoading: fetchingContacts } =
    useContact();
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, ContactStatus>
  >({});

  const contacts = useMemo<ContactDetail[]>(
    () =>
      fetchedContacts.map((item) =>
        statusOverrides[item.id]
          ? { ...item, status: statusOverrides[item.id] }
          : item,
      ),
    [fetchedContacts, statusOverrides],
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | ContactStatus>(
    "All",
  );
  const [serviceFilter, setServiceFilter] = useState<"All" | ServiceType>(
    "All",
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const selectedContact = useMemo(
    () => contacts.find((c) => c.id === selectedId) ?? null,
    [contacts, selectedId],
  );

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return contacts.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesService =
        serviceFilter === "All" || item.servicesNeeded.includes(serviceFilter);
      const matchesSearch =
        !q ||
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.projectDetails.toLowerCase().includes(q);
      return matchesStatus && matchesService && matchesSearch;
    });
  }, [contacts, searchQuery, statusFilter, serviceFilter]);

  const counts = useMemo(() => {
    const processing = contacts.filter((c) => c.status === "Processing").length;
    const completed = contacts.filter((c) => c.status === "Completed").length;
    return { total: contacts.length, processing, completed };
  }, [contacts]);

  const toggleStatus = (id: string) => {
    const current = contacts.find((item) => item.id === id);
    if (!current) return;
    setStatusOverrides((prev) => ({
      ...prev,
      [id]: current.status === "Processing" ? "Completed" : "Processing",
    }));
  };

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  if (fetchingContacts) return <ContactSkeleton />;

  return (
    <div className="w-full max-w-7xl pb-12 mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#0F172A]">Contacts</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Review client inquiries submitted from your website contact form.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards counts={counts} />

      {/* Search & Filter Toolbar */}
      <SearchContact
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        SERVICES={SERVICES}
        serviceFilter={serviceFilter}
        setServiceFilter={setServiceFilter}
      />

      {/* Mobile Card List */}
      <MobileCardList
        filteredContacts={filteredContacts}
        setSelectedId={setSelectedId}
      />

      {/* Tablet & Desktop Contacts Table */}
      <ContactTable
        filteredContacts={filteredContacts}
        setSelectedId={setSelectedId}
      />

      {/* Contact Detail Slide-Over Drawer */}
      {selectedContact && (
        <ContactSlideOverDrawer
          setSelectedId={setSelectedId}
          selectedContact={selectedContact}
          toggleStatus={toggleStatus}
          copiedField={copiedField}
          handleCopy={handleCopy}
        />
      )}
    </div>
  );
};

export default ContactsView;
