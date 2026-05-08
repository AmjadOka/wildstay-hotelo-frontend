import { graphql, HttpResponse } from 'msw';
import type { Cabin, User, Booking, Settings } from '@/lib/graphql/gql.types';
import { UserRole, BookingStatus, PaymentStatus } from '@/lib/graphql/gql.types';

// ─── Mock data ────────────────────────────────────────────────────────────────

export const mockUser: User = {
  id: 'user-1',
  fullName: 'Jane Manager',
  email: 'jane@wildstay.com',
  role: UserRole.MANAGER,
  active: true,
  avatar: undefined,
};

export const mockCabin: Cabin = {
  id: 'cabin-1',
  name: 'Forest Retreat',
  maxCapacity: 4,
  regularPrice: 150,
  discount: 20,
  image: 'https://picsum.photos/seed/cabin1/800/500',
  description: 'A cozy cabin in the heart of the forest.',
  ratingAvg: 4.7,
  ratingCount: 23,
};

export const mockBooking: Booking = {
  id: 'booking-1',
  cabinId: 'cabin-1',
  cabin: mockCabin,
  guestId: 'user-1',
  guest: mockUser,
  startDate: '2025-09-01T00:00:00Z',
  endDate: '2025-09-05T00:00:00Z',
  numNights: 4,
  numGuests: 2,
  hasBreakfast: true,
  cabinPrice: 520,
  extrasPrice: 80,
  totalPrice: 600,
  status: BookingStatus.CONFIRMED,
  paymentStatus: PaymentStatus.PAID,
  isPaid: true,
  active: true,
  createdAt: '2025-08-01T00:00:00Z',
  updatedAt: '2025-08-01T00:00:00Z',
};

export const mockSettings: Settings = {
  _id: 'settings-1',
  minBookingLength: 2,
  maxBookingLength: 14,
  maxGuestsPerBooking: 8,
  breakfastPrice: 20,
};

// ─── Handlers ─────────────────────────────────────────────────────────────────

export const handlers = [
  // Auth
  graphql.mutation('Login', () =>
    HttpResponse.json({
      data: {
        login: {
          status: 200,
          message: 'Login successful',
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
          data: mockUser,
        },
      },
    }),
  ),

  graphql.mutation('SignUp', () =>
    HttpResponse.json({
      data: {
        signUp: {
          status: 201,
          message: 'User created',
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
          data: { ...mockUser, id: 'user-new', role: UserRole.GUEST },
        },
      },
    }),
  ),

  graphql.query('FindMe', () =>
    HttpResponse.json({ data: { findMe: mockUser } }),
  ),

  // Cabins
  graphql.query('Cabins', () =>
    HttpResponse.json({
      data: {
        cabins: {
          data: [mockCabin],
          meta: { total: 1, page: 1, limit: 10, totalPages: 1 },
        },
      },
    }),
  ),

  graphql.query('Cabin', ({ variables }) =>
    HttpResponse.json({
      data: { cabin: { ...mockCabin, id: variables.id as string } },
    }),
  ),

  graphql.mutation('CreateCabin', ({ variables }) =>
    HttpResponse.json({
      data: { createCabin: { ...mockCabin, ...(variables.input as object), id: 'cabin-new' } },
    }),
  ),

  graphql.mutation('UpdateCabin', ({ variables }) =>
    HttpResponse.json({
      data: { updateCabin: { ...mockCabin, ...(variables.input as object) } },
    }),
  ),

  graphql.mutation('RemoveCabin', () =>
    HttpResponse.json({ data: { removeCabin: true } }),
  ),

  // Bookings
  graphql.query('AllBookings', () =>
    HttpResponse.json({
      data: {
        allBookings: {
          status: 200,
          message: 'OK',
          data: [mockBooking],
          meta: { total: 1, page: 1, limit: 15, totalPages: 1 },
        },
      },
    }),
  ),

  graphql.query('MyBookings', () =>
    HttpResponse.json({
      data: {
        myBookings: {
          status: 200,
          message: 'OK',
          data: [mockBooking],
          meta: { total: 1, page: 1, limit: 15, totalPages: 1 },
        },
      },
    }),
  ),

  graphql.query('Booking', ({ variables }) =>
    HttpResponse.json({
      data: {
        booking: {
          status: 200,
          message: 'OK',
          data: { ...mockBooking, id: variables.id as string },
        },
      },
    }),
  ),

  graphql.mutation('CreateBooking', ({ variables }) =>
    HttpResponse.json({
      data: {
        createBooking: {
          status: 201,
          message: 'Booking created',
          data: { ...mockBooking, id: 'booking-new', ...(variables.input as object) },
        },
      },
    }),
  ),

  graphql.mutation('ConfirmBooking', () =>
    HttpResponse.json({
      data: {
        confirmBooking: {
          status: 200,
          message: 'Confirmed',
          data: { ...mockBooking, status: BookingStatus.CONFIRMED },
        },
      },
    }),
  ),

  graphql.mutation('CheckIn', () =>
    HttpResponse.json({
      data: {
        checkIn: {
          status: 200,
          message: 'Checked in',
          data: { ...mockBooking, status: BookingStatus.CHECKED_IN, checkedInAt: new Date().toISOString() },
        },
      },
    }),
  ),

  graphql.mutation('CheckOut', () =>
    HttpResponse.json({
      data: {
        checkOut: {
          status: 200,
          message: 'Checked out',
          data: { ...mockBooking, status: BookingStatus.CHECKED_OUT, checkedOutAt: new Date().toISOString() },
        },
      },
    }),
  ),

  graphql.mutation('CancelBooking', () =>
    HttpResponse.json({
      data: { cancelBooking: { status: 200, message: 'Cancelled', id: 'booking-1' } },
    }),
  ),

  // Settings
  graphql.query('Settings', () =>
    HttpResponse.json({ data: { settings: mockSettings } }),
  ),

  graphql.mutation('UpdateSettings', ({ variables }) =>
    HttpResponse.json({
      data: { updateSettings: { ...mockSettings, ...(variables.input as object) } },
    }),
  ),

  // Users
  graphql.query('FindAllUsers', () =>
    HttpResponse.json({
      data: {
        findAllUsers: {
          data: [mockUser],
          meta: { total: 1, page: 1, limit: 15, totalPages: 1 },
        },
      },
    }),
  ),

  // Reviews
  graphql.query('CabinReviews', () =>
    HttpResponse.json({
      data: {
        cabinReviews: {
          status: 200,
          message: 'OK',
          data: {
            data: [
              { id: 'r-1', userId: 'user-1', cabinId: 'cabin-1', rating: 5, comment: 'Amazing!', isEdited: false, updatedAt: new Date().toISOString() },
            ],
            meta: { total: 1, page: 1, limit: 10, totalPages: 1 },
          },
        },
      },
    }),
  ),

  graphql.mutation('CreateReview', ({ variables }) =>
    HttpResponse.json({
      data: {
        createReview: {
          status: 201,
          message: 'Review created',
          data: { id: 'r-new', userId: 'user-1', isEdited: false, ...(variables.input as object) },
        },
      },
    }),
  ),
];
