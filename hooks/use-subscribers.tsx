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

const SUBSCRIBERS_QUERY_KEY = ["subscribers:fetch"] as const;

export function useSubscribers() {
  const queryClient = useQueryClient();

  const { data, isLoading, error, isError, refetch } = useQuery({
    queryKey: SUBSCRIBERS_QUERY_KEY,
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
      queryClient.invalidateQueries({ queryKey: SUBSCRIBERS_QUERY_KEY });
    },
  });

  const createMutation = useMutation({
    mutationFn: async (payload: { email: string; source?: string }) => {
      const { data: res } = await axios.post("/api/v1/subscribe", payload);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIBERS_QUERY_KEY });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async (payload: { id: string; status: SubscriberStatus }) => {
      const { data: res } = await axios.put("/api/v1/subscribe", payload);
      return res;
    },
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: SUBSCRIBERS_QUERY_KEY });
      const previous = queryClient.getQueryData<Subscriber[]>(
        SUBSCRIBERS_QUERY_KEY,
      );
      queryClient.setQueryData<Subscriber[]>(
        SUBSCRIBERS_QUERY_KEY,
        (old) =>
          old?.map((item) => (item.id === id ? { ...item, status } : item)) ??
          [],
      );
      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(SUBSCRIBERS_QUERY_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIBERS_QUERY_KEY });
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
    updateSubscriberStatus: updateStatusMutation.mutateAsync,
    isUpdatingStatus: updateStatusMutation.isPending,
    updatingSubscriberId: updateStatusMutation.isPending
      ? (updateStatusMutation.variables?.id ?? null)
      : null,
  };
}

export default useSubscribers;
