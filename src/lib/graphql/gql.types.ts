// ─── Enums ───────────────────────────────────────────────────────────────────

export enum UserRole {
  GUEST = "GUEST",
  EMPLOYEE = "EMPLOYEE",
  MANAGER = "MANAGER",
}

export enum BookingStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  CHECKED_IN = "CHECKED_IN",
  CHECKED_OUT = "CHECKED_OUT",
  CANCELLED_BY_GUEST = "CANCELLED_BY_GUEST",
  CANCELLED_BY_ADMIN = "CANCELLED_BY_ADMIN",
  CANCELLED_SYSTEM = "CANCELLED_SYSTEM",
  NO_SHOW = "NO_SHOW",
  EXPIRED = "EXPIRED",
}

export enum PaymentStatus {
  UNPAID = "UNPAID",
  AUTHORIZED = "AUTHORIZED",
  PAID = "PAID",
  PARTIALLY_REFUNDED = "PARTIALLY_REFUNDED",
  REFUNDED = "REFUNDED",
  FAILED = "FAILED",
}

// ─── Core Types ──────────────────────────────────────────────────────────────

export interface Cabin {
  id: string;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  image: string;
  description: string;
  ratingAvg: number;
  ratingCount: number;
}

export interface CabinMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CabinsResponse {
  data: Cabin[];
  meta: CabinMeta;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  gender?: string;
  avatar?: string;
  phoneNumber?: string;
  address?: string;
  active: boolean;
}

export interface UserMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface UsersResponse {
  data: User[];
  meta: UserMeta;
}

export interface AuthResponse {
  status: number;
  message: string;
  accessToken?: string;
  refreshToken?: string;
  data?: User;
}

export interface MessageResponse {
  status: number;
  message: string;
}

export interface Booking {
  id: string;
  cabinId: string;
  cabin?: Cabin;
  guestId: string;
  guest?: User;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  hasBreakfast: boolean;
  observations?: string;
  cabinPrice: number;
  extrasPrice: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  isPaid: boolean;
  active: boolean;
  paymentDueAt?: string;
  cancelReason?: string;
  cancelledAt?: string;
  cancelledBy?: string;
  checkedInAt?: string;
  checkedOutAt?: string;
  expiredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BookingResponse {
  status: number;
  message: string;
  data: Booking;
}

export interface BookingListResponse {
  status: number;
  message: string;
  data: Booking[];
  meta?: BookingMeta;
}

export interface DeleteResponse {
  status: number;
  message: string;
  id?: string;
}

export interface Settings {
  _id: string;
  minBookingLength: number;
  maxBookingLength: number;
  maxGuestsPerBooking: number;
  breakfastPrice: number;
}

export interface UploadResponse {
  url: string;
  publicId: string;
  folder: string;
}

export interface Review {
  id: string;
  userId: string;
  rating: number;
  comment?: string;
  isEdited: boolean;
  updatedAt?: string;
  cabinId: string;
  bookingId: string;
}

export interface ReviewMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ReviewPaginatedData {
  data: Review[];
  meta: ReviewMeta;
}

export interface ReviewListResponse {
  status: number;
  message: string;
  data: ReviewPaginatedData;
}

export interface ReviewResponse {
  status: number;
  message: string;
  data: Review;
}

export interface DeleteReviewResponse {
  status: number;
  message: string;
  success: boolean;
}

// ─── Query Inputs ─────────────────────────────────────────────────────────────

export interface CabinQueryInput {
  page?: number;
  limit?: number;
  search?: string;
  minCapacity?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface UserQueryInput {
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  active?: boolean;
}

export interface BookingQueryInput {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  cabinId?: string;
  guestId?: string;
  status?: BookingStatus;
  startDate?: string;
  endDate?: string;
}

export interface ReviewQueryInput {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

// ─── Mutation Inputs ──────────────────────────────────────────────────────────

export interface CreateCabinInput {
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount?: number;
  description: string;
  image: string;
}

export interface UpdateCabinInput {
  name?: string;
  maxCapacity?: number;
  regularPrice?: number;
  discount?: number;
  description?: string;
  image?: string;
}

export interface UpdateUserInput {
  fullName?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  phoneNumber?: string;
  avatar?: string;
}

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface ResetPasswordInput {
  email: string;
}

export interface VerifyCodeInput {
  email: string;
  code: string;
}

export interface ChangePasswordInput {
  email: string;
  newPassword: string;
}

export interface CreateBookingInput {
  cabinId: string;
  startDate: string;
  endDate: string;
  numGuests: number;
  hasBreakfast?: boolean;
  observations?: string;
}

export interface UpdateBookingInput {
  cabinId?: string;
  startDate?: string;
  endDate?: string;
  numGuests?: number;
  hasBreakfast?: boolean;
  observations?: string;
}

export interface UpdateSettingsInput {
  minBookingLength?: number;
  maxBookingLength?: number;
  maxGuestsPerBooking?: number;
  breakfastPrice?: number;
}

export interface CreateReviewInput {
  bookingId: string;
  rating: number;
  comment?: string;
}

export interface UpdateReviewInput {
  reviewId: string;
  rating: number;
  comment?: string;
}
