import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import type { Settings, UpdateSettingsInput } from '@/lib/graphql/gql.types';

const SETTINGS_QUERY = /* GraphQL */ `
  query Settings {
    settings {
      _id
      minBookingLength
      maxBookingLength
      maxGuestsPerBooking
      breakfastPrice
    }
  }
`;

const UPDATE_SETTINGS_MUTATION = /* GraphQL */ `
  mutation UpdateSettings($input: UpdateSettingsInput!) {
    updateSettings(input: $input) {
      _id
      minBookingLength
      maxBookingLength
      maxGuestsPerBooking
      breakfastPrice
    }
  }
`;

export function useSettings() {
  return useQuery({
    queryKey: queryKeys.settings.all(),
    queryFn: () =>
      gqlFetcher<{ settings: Settings }>({ query: SETTINGS_QUERY }).then((d) => d.settings),
    staleTime: 1000 * 60 * 30,
  });
}

export function useUpdateSettings() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateSettingsInput) =>
      gqlFetcher<{ updateSettings: Settings }>({
        query: UPDATE_SETTINGS_MUTATION,
        variables: { input },
      }).then((d) => d.updateSettings),

    // Optimistic update
    onMutate: async (input) => {
      await qc.cancelQueries({ queryKey: queryKeys.settings.all() });
      const previous = qc.getQueryData<Settings>(queryKeys.settings.all());
      if (previous) {
        qc.setQueryData<Settings>(queryKeys.settings.all(), { ...previous, ...input });
      }
      return { previous };
    },

    onError(_err, _input, ctx) {
      if (ctx?.previous) qc.setQueryData(queryKeys.settings.all(), ctx.previous);
    },

    onSettled() {
      qc.invalidateQueries({ queryKey: queryKeys.settings.all() });
    },
  });
}
