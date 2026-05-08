// ─── GQL Documents ────────────────────────────────────────────────────────────

export const CABIN_REVIEWS_QUERY = /* GraphQL */ `
  query CabinReviews($bookingId: ID!, $query: ReviewQueryInput) {
    cabinReviews(bookingId: $bookingId, query: $query) {
      status
      message
      data {
        data {
          id
          userId
          bookingId
          rating
          comment
          isEdited
          updatedAt
        }
        meta {
          total
          page
          limit
          totalPages
        }
      }
    }
  }
`;

export const MY_REVIEWS_QUERY = /* GraphQL */ `
  query MyReviews($query: ReviewQueryInput) {
    myReviews(query: $query) {
      status
      message
      data {
        data {
          id
          userId
          cabinId
          rating
          comment
          isEdited
          updatedAt
          bookingId
        }
        meta {
          total
          page
          limit
          totalPages
        }
      }
    }
  }
`;

export const ALL_REVIEWS_QUERY = /* GraphQL */ `
  query Reviews($query: ReviewQueryInput) {
    reviews(query: $query) {
      status
      message
      data {
        data {
          id
          userId
          cabinId
          rating
          comment
          isEdited
          updatedAt
        }
        meta {
          total
          page
          limit
          totalPages
        }
      }
    }
  }
`;

export const CREATE_REVIEW_MUTATION = /* GraphQL */ `
  mutation CreateReview($input: CreateReviewInput!) {
    createReview(input: $input) {
      status
      message
      data {
        id
        rating
        comment
        isEdited
        updatedAt
      }
    }
  }
`;

export const UPDATE_REVIEW_MUTATION = /* GraphQL */ `
  mutation UpdateReview($input: UpdateReviewInput!) {
    updateReview(input: $input) {
      status
      message
      data {
        id
        rating
        comment
        isEdited
        updatedAt
      }
    }
  }
`;

export const DELETE_REVIEW_MUTATION = /* GraphQL */ `
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id) {
      status
      message
      success
    }
  }
`;
