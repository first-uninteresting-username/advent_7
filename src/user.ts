import { signal } from "@preact/signals";
import type { User } from "./auth";

export const user = signal<User | null>(null);

export async function loadUser() {
  const res = await fetch("/auth/me");
  user.value = res.ok ? await res.json() : null;
}
