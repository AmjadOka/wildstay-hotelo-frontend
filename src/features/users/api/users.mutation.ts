import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import {
  UPDATE_USER_MUTATION,
  DELETE_USER_MUTATION,
  UPLOAD_AVATAR_MUTATION,
  DELETE_AVATAR_MUTATION,
} from './users.gql';
import type { UpdateUserInput, UploadResponse, User } from '@/lib/graphql/gql.types';
import { useAuthStore } from '@/features/auth/store/auth.store';

export function useUpdateUser() {
  const qc = useQueryClient();
  const { setUser, user: me } = useAuthStore();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateUserInput }) =>
      gqlFetcher<{ updateUser: User }>({
        query: UPDATE_USER_MUTATION,
        variables: { id, input },
      }).then((d) => d.updateUser),

    onSuccess(data) {
      qc.setQueryData(queryKeys.users.detail(data.id), data);
      qc.invalidateQueries({ queryKey: queryKeys.users.all() });
      // Sync auth store if editing self
      if (me?.id === data.id) setUser(data);
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ deleteUser: boolean }>({
        query: DELETE_USER_MUTATION,
        variables: { id },
      }).then((d) => d.deleteUser),

    onSuccess(_data, id) {
      qc.removeQueries({ queryKey: queryKeys.users.detail(id) });
      qc.invalidateQueries({ queryKey: queryKeys.users.all() });
    },
  });
}

export function useUploadAvatar() {
  const qc = useQueryClient();
  const { user, setUser } = useAuthStore();

  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append(
        'operations',
        JSON.stringify({
          query: UPLOAD_AVATAR_MUTATION,
          variables: { file: null },
        }),
      );
      formData.append('map', JSON.stringify({ '0': ['variables.file'] }));
      formData.append('0', file);

      return fetch(import.meta.env.VITE_GQL_URL ?? 'http://localhost:3000/graphql', {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
        },
      })
        .then((r) => r.json())
        .then((d) => d.data?.uploadAvatar as UploadResponse);
    },

    onSuccess(data) {
      if (user && data?.url) {
        const updated = { ...user, avatar: data.url };
        setUser(updated);
        qc.setQueryData(queryKeys.auth.me(), updated);
      }
    },
  });
}

export function useDeleteAvatar() {
  const qc = useQueryClient();
  const { user, setUser } = useAuthStore();

  return useMutation({
    mutationFn: () =>
      gqlFetcher<{ deleteAvatar: boolean }>({ query: DELETE_AVATAR_MUTATION }).then(
        (d) => d.deleteAvatar,
      ),

    onSuccess() {
      if (user) {
        const updated = { ...user, avatar: undefined };
        setUser(updated);
        qc.setQueryData(queryKeys.auth.me(), updated);
      }
    },
  });
}


