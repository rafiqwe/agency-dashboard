"use client";

import type {
  ContactStatus,
  ContactSubmission,
  ServiceType,
} from "@/components/dashboard/ContactsTable";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

const CONTACT_QUERY_KEY = ["contact:fetch"] as const;

export function useContact() {
  const queryClient = useQueryClient();

  const { data, isLoading, error, isError, refetch } = useQuery({
    queryKey: CONTACT_QUERY_KEY,
    queryFn: fetchContact,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });

  const updateStatusMutation = useMutation({
    mutationFn: async (payload: { id: string; status: ContactStatus }) => {
      const { data: res } = await axios.put("/api/v1/contact", payload);
      return res;
    },
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: CONTACT_QUERY_KEY });
      const previous =
        queryClient.getQueryData<ContactSubmission[]>(CONTACT_QUERY_KEY);
      queryClient.setQueryData<ContactSubmission[]>(
        CONTACT_QUERY_KEY,
        (old) =>
          old?.map((item) => (item.id === id ? { ...item, status } : item)) ??
          [],
      );
      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(CONTACT_QUERY_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: CONTACT_QUERY_KEY });
    },
  });

  return {
    contacts: data ?? EMPTY,
    isLoading,
    isError,
    error,
    refetch,
    updateContactStatus: updateStatusMutation.mutateAsync,
    isUpdatingStatus: updateStatusMutation.isPending,
    updatingContactId: updateStatusMutation.isPending
      ? (updateStatusMutation.variables?.id ?? null)
      : null,
  };
}

export default useContact;

