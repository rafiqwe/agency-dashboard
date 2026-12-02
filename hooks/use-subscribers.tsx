"use client";

import type {
  Subscriber,
  SubscriberSource,
  SubscriberStatus,
} from "@/components/dashboard/SubscribersView";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

interface ApiSubscriber {
  id: string;
  SUBID: string;
  email: string;
  source: string;
  createAt: string;
  status: string;
}

const EMPTY: Subscriber[] = [];

const formatSubscribedAt = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const fetchSubscribers = async (): Promise<Subscriber[]> => {
  const { data } = await axios.get<{ data: ApiSubscriber[] }>(
    "/api/v1/subscribe",
  );
  return (data.data ?? []).map((s) => ({
    id: s.id,
    email: s.email,
    status: s.status as SubscriberStatus,
    source: s.source as SubscriberSource,
    subscribedAt: formatSubscribedAt(s.createAt),
  }));
};

export function useSubscribers() {
  const queryClient = useQueryClient();

  const { data, isLoading, error, isError, refetch } = useQuery({
    queryKey: ["subscribers:fetch"],
    queryFn: fetchSubscribers,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });

  const deleteMutation = useMutation({
    mutationFn: async (subscribeId: string) => {
      const { data: res } = await axios.delete("/api/v1/subscribe", {
        params: { subscribeId },
      });
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscribers:fetch"] });
    },
  });

  const createMutation = useMutation({
    mutationFn: async (payload: { email: string; source?: string }) => {
      const { data: res } = await axios.post("/api/v1/subscribe", payload);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscribers:fetch"] });
    },
  });

  return {
    subscribers: data ?? EMPTY,
    isLoading,
    isError,
    error,
    refetch,
    deleteSubscriber: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    createSubscriber: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
  };
}

export default useSubscribers;
