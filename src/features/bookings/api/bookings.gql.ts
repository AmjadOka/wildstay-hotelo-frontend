// ─── GQL Documents ────────────────────────────────────────────────────────────

export const MY_BOOKINGS_QUERY = /* GraphQL */ `
  query MyBookings {
    myBookings {
      status
      message
      data {
        id
        cabinId
        cabin { id name image regularPrice }
        startDate
        endDate
        numNights
        numGuests
        hasBreakfast
        cabinPrice
        extrasPrice
        totalPrice
        status
        paymentStatus
        isPaid
        createdAt
      }
      meta { total page limit totalPages }
    }
  }
`;

export const ALL_BOOKINGS_QUERY = /* GraphQL */ `
  query AllBookings($query: BookingQueryInput) {
    allBookings(query: $query) {
      status
      message
      data {
        id
        cabinId
        cabin { id name image }
        guestId
        guest { id fullName email avatar }
        startDate
        endDate
        numNights
        numGuests
        hasBreakfast
        observations
        cabinPrice
        extrasPrice
        totalPrice
        status
        paymentStatus
        isPaid
        active
        cancelReason
        createdAt
        updatedAt
      }
      meta { total page limit totalPages }
    }
  }
`;

export const BOOKING_QUERY = /* GraphQL */ `
  query Booking($id: ID!) {
    booking(id: $id) {
      status
      message
      data {
        id
        cabinId
        cabin { id name image maxCapacity regularPrice discount description ratingAvg }
        guestId
        guest { id fullName email avatar phoneNumber }
        startDate
        endDate
        numNights
        numGuests
        hasBreakfast
        observations
        cabinPrice
        extrasPrice
        totalPrice
        status
        paymentStatus
        isPaid
        active
        paymentDueAt
        cancelReason
        cancelledAt
        checkedInAt
        checkedOutAt
        createdAt
        updatedAt
      }
    }
  }
`;

export const CREATE_BOOKING_MUTATION = /* GraphQL */ `
  mutation CreateBooking($input: CreateBookingInput!) {
    createBooking(input: $input) {
      status
      message
      data { id status totalPrice createdAt }
    }
  }
`;

export const UPDATE_BOOKING_MUTATION = /* GraphQL */ `
  mutation UpdateBooking($id: ID!, $input: UpdateBookingInput!) {
    updateBooking(id: $id, input: $input) {
      status
      message
      data { id status updatedAt }
    }
  }
`;

export const CANCEL_BOOKING_MUTATION = /* GraphQL */ `
  mutation CancelBooking($id: ID!, $reason: String) {
    cancelBooking(id: $id, reason: $reason) {
      status
      message
      id
    }
  }
`;

export const CONFIRM_BOOKING_MUTATION = /* GraphQL */ `
  mutation ConfirmBooking($id: ID!) {
    confirmBooking(id: $id) {
      status
      message
      data { id status }
    }
  }
`;

export const CHECK_IN_MUTATION = /* GraphQL */ `
  mutation CheckIn($id: ID!) {
    checkIn(id: $id) {
      status
      message
      data { id status checkedInAt }
    }
  }
`;

export const CHECK_OUT_MUTATION = /* GraphQL */ `
  mutation CheckOut($id: ID!) {
    checkOut(id: $id) {
      status
      message
      data { id status checkedOutAt }
    }
  }
`;

export const MARK_NO_SHOW_MUTATION = /* GraphQL */ `
  mutation MarkNoShow($id: ID!) {
    markNoShow(id: $id) {
      status
      message
      data { id status }
    }
  }
`;
