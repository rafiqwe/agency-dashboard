"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface DbUser {
  id: string;
  clerkId: string;
  email: string;
  name: string;
  username: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  emailVerified: string | null;
}

const fetchAuthUser = async (): Promise<DbUser> => {
  const { data } = await axios.get<{ dbUser: DbUser }>("/api/v1/auth");
  return data.dbUser;
};

export function useAuth() {
  const { data, isLoading, error, isError, refetch } = useQuery({
    queryKey: ["auth:user"],
    queryFn: fetchAuthUser,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  return {
    user: data ?? null,
    isLoading,
    isError,
    error,
    refetch,
  };
}

export default useAuth;
