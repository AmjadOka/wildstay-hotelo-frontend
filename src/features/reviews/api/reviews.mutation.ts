import { useMutation, useQueryClient } from "@tanstack/react-query";
import { gqlFetcher } from "@/lib/graphql/fetcher";
import { queryKeys } from "@/lib/react-query/queryKeys";
import {
  CREATE_REVIEW_MUTATION,
  UPDATE_REVIEW_MUTATION,
  DELETE_REVIEW_MUTATION,
} from "./reviews.gql";
import type {
  CreateReviewInput,
  DeleteReviewResponse,
  ReviewListResponse,
  ReviewResponse,
  UpdateReviewInput,
} from "@/lib/graphql/gql.types";

export function useCreateReview() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateReviewInput) =>
      gqlFetcher<{ createReview: ReviewResponse }>({
        query: CREATE_REVIEW_MUTATION,
        variables: { input },
      }).then((d) => d.createReview),

    onSuccess(_data, variables) {
      qc.invalidateQueries({
        queryKey: queryKeys.reviews.byCabin(variables.bookingId),
      });
      qc.invalidateQueries({ queryKey: queryKeys.reviews.my() });
    },
  });
}

export function useUpdateReview() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateReviewInput) =>
      gqlFetcher<{ updateReview: ReviewResponse }>({
        query: UPDATE_REVIEW_MUTATION,
        variables: { input },
      }).then((d) => d.updateReview),

    // Optimistic update in myReviews list
    onMutate: async (input) => {
      await qc.cancelQueries({ queryKey: queryKeys.reviews.my() });

      const previousMyReviews = qc.getQueriesData<ReviewListResponse>({
        queryKey: queryKeys.reviews.my(),
      });

      qc.setQueriesData<ReviewListResponse>(
        { queryKey: queryKeys.reviews.my() },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              data: old.data.data.map((r) =>
                r.id === input.reviewId
                  ? {
                      ...r,
                      rating: input.rating,
                      comment: input.comment,
                      isEdited: true,
                    }
                  : r
              ),
            },
          };
        }
      );

      return { previousMyReviews };
    },

    onError(_err, _input, ctx) {
      if (ctx?.previousMyReviews) {
        ctx.previousMyReviews.forEach(([key, data]) =>
          qc.setQueryData(key, data)
        );
      }
    },

    onSettled() {
      qc.invalidateQueries({ queryKey: queryKeys.reviews.my() });
      qc.invalidateQueries({ queryKey: queryKeys.reviews.all() });
    },
  });
}

export function useDeleteReview() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      gqlFetcher<{ deleteReview: DeleteReviewResponse }>({
        query: DELETE_REVIEW_MUTATION,
        variables: { id },
      }).then((d) => d.deleteReview),

    // Optimistic remove
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: queryKeys.reviews.all() });

      const previousAll = qc.getQueriesData<ReviewListResponse>({
        queryKey: queryKeys.reviews.all(),
      });

      qc.setQueriesData<ReviewListResponse>(
        { queryKey: queryKeys.reviews.all() },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              data: old.data.data.filter((r) => r.id !== id),
            },
          };
        }
      );

      return { previousAll };
    },

    onError(_err, _id, ctx) {
      if (ctx?.previousAll) {
        ctx.previousAll.forEach(([key, data]) => qc.setQueryData(key, data));
      }
    },

    onSettled() {
      qc.invalidateQueries({ queryKey: queryKeys.reviews.all() });
    },
  });
}
