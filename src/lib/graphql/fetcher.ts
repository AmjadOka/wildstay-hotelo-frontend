import { useAuthStore } from "@/features/auth/store/auth.store";

const GQL_ENDPOINT = "http://localhost:3000/graphql";

interface FetcherOptions {
  query: string;
  variables?: Record<string, unknown>;
  signal?: AbortSignal;
}

export async function gqlFetcher<T>({
  query,
  variables,
  signal,
}: FetcherOptions): Promise<T> {
  const token = useAuthStore.getState().accessToken;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(GQL_ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
    signal,
  });

  if (!res.ok) {
    throw new Error(`Network error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();

  if (json.errors?.length) {
    const firstError = json.errors[0];
    // Token expired — attempt refresh
    if (firstError.extensions?.code === "UNAUTHENTICATED") {
      const refreshed = await attemptTokenRefresh();
      if (refreshed) {
        return gqlFetcher({ query, variables, signal });
      }
    }
    throw new Error(firstError.message ?? "GraphQL error");
  }

  return json.data as T;
}

async function attemptTokenRefresh(): Promise<boolean> {
  const { refreshToken, setTokens, logout } = useAuthStore.getState();
  if (!refreshToken) {
    logout();
    return false;
  }

  try {
    const res = await fetch(GQL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          mutation RefreshToken($refreshToken: String!) {
            refreshToken(refreshToken: $refreshToken) {
              accessToken
              refreshToken
            }
          }
        `,
        variables: { refreshToken },
      }),
    });

    const json = await res.json();
    const data = json.data?.refreshToken;

    if (data?.accessToken) {
      setTokens(data.accessToken, data.refreshToken);
      return true;
    }
  } catch {
    /* empty */
  }

  logout();
  return false;
}
