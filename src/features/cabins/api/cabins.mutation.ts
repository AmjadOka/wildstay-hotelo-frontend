import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import { CREATE_CABIN_MUTATION, UPDATE_CABIN_MUTATION, DELETE_CABIN_MUTATION } from './cabins.gql';
import type { Cabin, CabinsResponse, CreateCabinInput, UpdateCabinInput } from '@/lib/graphql/gql.types';

// ─── Create ───────────────────────────────────────────────────────────────────

export function useCreateCabin() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCabinInput) =>
      gqlFetcher<{ createCabin: Cabin }>({
        query: CREATE_CABIN_MUTATION,
        variables: { input },
      }).then((d) => d.createCabin),

    onSuccess() {
      qc.invalidateQueries({ queryKey: queryKeys.cabins.all() });
    },
  });
}

// ─── Update ───────────────────────────────────────────────────────────────────

export function useUpdateCabin() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCabinInput }) =>
      gqlFetcher<{ updateCabin: Cabin }>({
        query: UPDATE_CABIN_MUTATION,
        variables: { id, input },
      }).then((d) => d.updateCabin),

    // Optimistic update
    onMutate: async ({ id, input }) => {
      await qc.cancelQueries({ queryKey: queryKeys.cabins.all() });

      const previousDetail = qc.getQueryData<Cabin>(queryKeys.cabins.detail(id));

      if (previousDetail) {
        qc.setQueryData<Cabin>(queryKeys.cabins.detail(id), {
          ...previousDetail,
          ...input,
        });
      }

      return { previousDetail };
    },

    onError(_err, { id }, ctx) {
      if (ctx?.previousDetail) {
        qc.setQueryData(queryKeys.cabins.detail(id), ctx.previousDetail);
      }
    },

    onSettled(_data, _err, { id }) {
      qc.invalidateQueries({ queryKey: queryKeys.cabins.detail(id) });
      qc.invalidateQueries({ queryKey: queryKeys.cabins.all() });
    },
  });
}

// ─── Delete ───────────────────────────────────────────────────────────────────

export function useDeleteCabin() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ removeCabin: boolean }>({
        query: DELETE_CABIN_MUTATION,
        variables: { id },
      }).then((d) => d.removeCabin),

    // Optimistic: remove from list immediately
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: queryKeys.cabins.all() });

      const previousLists = qc.getQueriesData<CabinsResponse>({
        queryKey: queryKeys.cabins.all(),
      });

      qc.setQueriesData<CabinsResponse>({ queryKey: queryKeys.cabins.all() }, (old) => {
        if (!old) return old;
        return { ...old, data: old.data.filter((c) => c.id !== id) };
      });

      return { previousLists };
    },

    onError(_err, _id, ctx) {
      if (ctx?.previousLists) {
        ctx.previousLists.forEach(([key, data]) => qc.setQueryData(key, data));
      }
    },

    onSettled() {
      qc.invalidateQueries({ queryKey: queryKeys.cabins.all() });
    },
  });
}
