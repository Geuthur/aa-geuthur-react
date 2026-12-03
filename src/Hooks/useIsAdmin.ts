// AA Geuthur React
import { useUserData } from "@/Hooks/useUserData";

/**
 * Tells whether the current user is an admin (`is_admin` of the `user/` endpoint).
 *
 * Apps use it to show admin-only actions, e.g. global update tasks or a forced refresh.
 * `false` while the user is loading or the request failed.
 */
export function useIsAdmin(): boolean {
  const { data } = useUserData();
  return data?.user.is_admin ?? false;
}
