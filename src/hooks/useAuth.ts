import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { clearAuth, setAuthUser, setAccessToken } from "@/lib/store/authSlice";
import { setUnreadCount } from "@/lib/store/notificationSlice";
import { AuthUser } from "@/types/auth/auth.types";
import { useCallback, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/services/auth/auth.service";
import { cartKeys } from "@/services/cart/cart.hook";
import { toast } from "sonner";

export const useProfile = (options?: { enabled?: boolean }) => {
  const dispatch = useDispatch();
  const { signIn } = useAuth();
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);

  const query = useQuery({
    queryKey: ["profile"],
    queryFn: () => authService.getProfile(),
    retry: false,
    ...options,
    enabled: !!accessToken && options?.enabled !== false,
  });

  const { data, isSuccess } = query;

  useEffect(() => {
    if (isSuccess && data?.data?.user) {
      const user = data?.data?.user;
      signIn({
        id: user?.id,
        name: user?.fullName,
        email: user?.email,
        business: user?.businessName || "",
        addresses: user?.addresses || [],
        allowCredit: Boolean(user?.allowCredit),
        creditLimit: Number(user?.creditLimit || 0),
        allowCod: Boolean(user?.allowCod),
        codLimit: Number(user?.codLimit || 0),
        minOrderAmount: Number(user?.minOrderAmount ?? 150),
        companyRegistrationNumber: user?.companyRegistrationNumber,
        vatNumber: user?.vatNumber,
        registeredAddress: user?.registeredAddress,
        directorDetails: user?.directorDetails,
        accountsPayable: user?.accountsPayable,
      });
      if (typeof data?.data?.unreadNotificationCount === "number") {
        dispatch(setUnreadCount(data?.data?.unreadNotificationCount));
      }
    }
  }, [isSuccess, data, signIn, dispatch]);

  return query;
};

export function useAuth() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const user = useSelector((state: RootState) => state.auth.user);

  const signIn = useCallback(
    (userData: AuthUser, token?: string) => {
      dispatch(setAuthUser(userData));
      if (token) {
        dispatch(setAccessToken(token));
      }
      queryClient.invalidateQueries();
    },
    [dispatch, queryClient],
  );

  const signOut = useCallback(async () => {
    try {
      await authService.logout();
      toast.success("Successfully logged out!");
    } catch (err: any) {
      if (err?.response?.status !== 401) {
        console.error("Logout failed:", err);
        toast.error(err.response?.data?.message || "Logout failed.");
      }
    } finally {
      dispatch(clearAuth());
      queryClient.setQueryData(cartKeys.detail(), null);
      queryClient.removeQueries({ queryKey: cartKeys.all });
      queryClient.clear();
      queryClient.invalidateQueries();
      if (typeof window !== "undefined") {
        localStorage.clear();
        sessionStorage.clear();
      }
    }
  }, [dispatch, queryClient]);

  const accessToken = useSelector((state: RootState) => state.auth.accessToken);
  const queryState = queryClient.getQueryState(["profile"]);
  const ready =
    !accessToken || (queryState ? queryState?.status !== "pending" : true);

  return {
    user,
    ready,
    signIn,
    signOut,
  };
}

export default useAuth;
