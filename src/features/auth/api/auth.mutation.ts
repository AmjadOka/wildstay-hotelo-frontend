import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gqlFetcher } from '@/lib/graphql/fetcher';
import { queryKeys } from '@/lib/react-query/queryKeys';
import {
  LOGIN_MUTATION,
  SIGN_UP_MUTATION,
  LOGOUT_MUTATION,
  RESET_PASSWORD_MUTATION,
  VERIFY_CODE_MUTATION,
  CHANGE_PASSWORD_MUTATION,
} from './auth.gql';
import type {
  AuthResponse,
  MessageResponse,
  SignInInput,
  SignUpInput,
  ResetPasswordInput,
  VerifyCodeInput,
  ChangePasswordInput,
} from '@/lib/graphql/gql.types';
import { useAuthStore } from '../store/auth.store';

// ─── Login ────────────────────────────────────────────────────────────────────

export function useLogin() {
  const { setTokens, setUser } = useAuthStore();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: SignInInput) =>
      gqlFetcher<{ login: AuthResponse }>({ query: LOGIN_MUTATION, variables: { input } }).then(
        (d) => d.login,
      ),
    onSuccess(data) {
      if (data.accessToken) setTokens(data.accessToken, data.refreshToken);
      if (data.data) {
        setUser(data.data);
        qc.setQueryData(queryKeys.auth.me(), data.data);
      }
    },
  });
}

// ─── Sign Up ──────────────────────────────────────────────────────────────────

export function useSignUp() {
  const { setTokens, setUser } = useAuthStore();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: SignUpInput) =>
      gqlFetcher<{ signUp: AuthResponse }>({ query: SIGN_UP_MUTATION, variables: { input } }).then(
        (d) => d.signUp,
      ),
    onSuccess(data) {
      if (data.accessToken) setTokens(data.accessToken, data.refreshToken);
      if (data.data) {
        setUser(data.data);
        qc.setQueryData(queryKeys.auth.me(), data.data);
      }
    },
  });
}

// ─── Logout ───────────────────────────────────────────────────────────────────

export function useLogout() {
  const { logout, user } = useAuthStore();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () =>
      gqlFetcher<{ logout: MessageResponse }>({
        query: LOGOUT_MUTATION,
        variables: { userId: user?.id ?? '' },
      }).then((d) => d.logout),
    onSettled() {
      logout();
      qc.clear();
    },
  });
}

// ─── Reset Password ───────────────────────────────────────────────────────────

export function useResetPassword() {
  return useMutation({
    mutationFn: (input: ResetPasswordInput) =>
      gqlFetcher<{ resetPassword: MessageResponse }>({
        query: RESET_PASSWORD_MUTATION,
        variables: { input },
      }).then((d) => d.resetPassword),
  });
}

// ─── Verify Code ──────────────────────────────────────────────────────────────

export function useVerifyCode() {
  return useMutation({
    mutationFn: (input: VerifyCodeInput) =>
      gqlFetcher<{ verifyCode: MessageResponse }>({
        query: VERIFY_CODE_MUTATION,
        variables: { input },
      }).then((d) => d.verifyCode),
  });
}

// ─── Change Password ──────────────────────────────────────────────────────────

export function useChangePassword() {
  return useMutation({
    mutationFn: (input: ChangePasswordInput) =>
      gqlFetcher<{ changePassword: MessageResponse }>({
        query: CHANGE_PASSWORD_MUTATION,
        variables: { input },
      }).then((d) => d.changePassword),
  });
}
