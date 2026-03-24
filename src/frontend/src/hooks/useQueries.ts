import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Character, Feature, Player } from "../backend.d";
import { useActor } from "./useActor";

export function useGetFeatures() {
  const { actor, isFetching } = useActor();
  return useQuery<Feature[]>({
    queryKey: ["features"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeatures();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCharacters() {
  const { actor, isFetching } = useActor();
  return useQuery<Character[]>({
    queryKey: ["characters"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCharacters();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTopPlayers(count: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<Player[]>({
    queryKey: ["topPlayers", count.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopPlayers(count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useGetTotalRegistrations() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["totalRegistrations"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getTotalRegistrations();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function usePreRegister() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, email }: { name: string; email: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.preRegister(name, email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["totalRegistrations"] });
    },
  });
}
