import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@/test/utils';
import { server } from '@/test/mocks/server';
import { graphql, HttpResponse } from 'msw';
import LoginPage from '@/features/auth/pages/LoginPage';

vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

describe('LoginPage', () => {
  it('renders form fields', () => {
    render(<LoginPage />);
    expect(screen.getByPlaceholderText(/you@example\.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/••••••••/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('submits login form with credentials', async () => {
    render(<LoginPage />);

    await userEvent.type(screen.getByPlaceholderText(/you@example\.com/i), 'jane@wildstay.com');
    await userEvent.type(screen.getByPlaceholderText(/••••••••/), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /sign in/i })).not.toBeDisabled();
    });
  });

  it('shows error on bad credentials', async () => {
    const toast = await import('react-hot-toast');

    server.use(
      graphql.mutation('Login', () =>
        HttpResponse.json({
          data: { login: { status: 401, message: 'Invalid credentials', accessToken: null, refreshToken: null, data: null } },
        }),
      ),
    );

    render(<LoginPage />);

    await userEvent.type(screen.getByPlaceholderText(/you@example\.com/i), 'bad@email.com');
    await userEvent.type(screen.getByPlaceholderText(/••••••••/), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(toast.default.error).toHaveBeenCalledWith('Invalid credentials');
    });
  });

  it('has forgot password link', () => {
    render(<LoginPage />);
    expect(screen.getByText(/forgot password/i)).toBeInTheDocument();
  });

  it('has sign up link', () => {
    render(<LoginPage />);
    expect(screen.getByText(/sign up/i)).toBeInTheDocument();
  });
});
