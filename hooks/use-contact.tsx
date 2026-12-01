"use client";

import type {
  ContactStatus,
  ContactSubmission,
  ServiceType,
} from "@/components/dashboard/ContactsTable";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface ApiContact {
  id: string;
  name: string;
  companyName: string | null;
  email: string;
  phone: string;
  budget: string;
  services: string[];
  projectDetails: string;
  OnTermAgree: boolean;
  createAt: string;
  status: string;
}

const fetchContact = async (): Promise<ContactSubmission[]> => {
  const { data } = await axios.get<{ contacts: ApiContact[] }>(
    "/api/v1/contact",
  );
  return data.contacts.map((c) => ({
    id: c.id,
    status: c.status as ContactStatus,
    fullName: c.name,
    email: c.email,
    companyName: c.companyName ?? "",
    phone: c.phone,
    budget: c.budget,
    servicesNeeded: c.services as ServiceType[],
    projectDetails: c.projectDetails,
    createdAt: c.createAt,
    onTermAgree: c.OnTermAgree,
  }));
};

const EMPTY: ContactSubmission[] = [];

export function useContact() {
  const { data, isLoading, error, isError, refetch } = useQuery({
    queryKey: ["contact:fetch"],
    queryFn: fetchContact,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });

  return {
    contacts: data ?? EMPTY,
    isLoading,
    isError,
    error,
    refetch,
  };
}

export default useContact;

