import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@/test/utils';
import { server } from '@/test/mocks/server';
import { graphql, HttpResponse } from 'msw';
import CabinsPage from '@/features/cabins/pages/CabinsPage';
import { mockCabin } from '@/test/mocks/handlers';

// ─── CabinsPage ───────────────────────────────────────────────────────────────

describe('CabinsPage', () => {
  it('renders cabin list after loading', async () => {
    render(<CabinsPage />);

    // Spinner shows first
    expect(screen.getByRole('status', { hidden: true }) ?? document.querySelector('.animate-spin')).toBeTruthy();

    // Cabin appears
    await waitFor(() => {
      expect(screen.getByText('Forest Retreat')).toBeInTheDocument();
    });
  });

  it('shows cabin price', async () => {
    render(<CabinsPage />);
    await waitFor(() => {
      expect(screen.getByText(/\$150/)).toBeInTheDocument();
    });
  });

  it('shows empty state when no cabins returned', async () => {
    server.use(
      graphql.query('Cabins', () =>
        HttpResponse.json({
          data: {
            cabins: { data: [], meta: { total: 0, page: 1, limit: 10, totalPages: 0 } },
          },
        }),
      ),
    );

    render(<CabinsPage />);
    await waitFor(() => {
      expect(screen.getByText(/no cabins found/i)).toBeInTheDocument();
    });
  });

  it('filters by search input', async () => {
    render(<CabinsPage />);
    await waitFor(() => screen.getByText('Forest Retreat'));

    const searchInput = screen.getByPlaceholderText(/search cabins/i);
    await userEvent.type(searchInput, 'Lake');

    // The query changes — MSW still responds with same mock, but we verify input
    expect(searchInput).toHaveValue('Lake');
  });
});

// ─── Cabin data assertions ────────────────────────────────────────────────────

describe('mockCabin fixture', () => {
  it('has required fields', () => {
    expect(mockCabin.id).toBeTruthy();
    expect(mockCabin.name).toBeTruthy();
    expect(mockCabin.regularPrice).toBeGreaterThan(0);
    expect(mockCabin.maxCapacity).toBeGreaterThan(0);
    expect(mockCabin.discount).toBeGreaterThanOrEqual(0);
    expect(mockCabin.ratingAvg).toBeGreaterThanOrEqual(0);
    expect(mockCabin.ratingAvg).toBeLessThanOrEqual(5);
  });

  it('effective price is regularPrice minus discount', () => {
    const effective = mockCabin.regularPrice - mockCabin.discount;
    expect(effective).toBe(130);
  });
});
