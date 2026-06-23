import type { User } from "../types/domain";

const TOKEN_KEY = "accessToken";
const USER_KEY = "user";

export function readStoredAuth(): {
  token: string | null;
  user: User | null;
} {
  const token = localStorage.getItem(TOKEN_KEY);
  const rawUser = localStorage.getItem(USER_KEY);

  return {
    token,
    user: rawUser ? (JSON.parse(rawUser) as User) : null,
  };
}

export function persistStoredAuth(token: string, user: User): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredAuth(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

