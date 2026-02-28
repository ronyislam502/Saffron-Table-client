"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { setCredentials } from "@/redux/features/authSlice";
import { ReactNode } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { useLazyGetSingleUserQuery } from "@/redux/api/userApi";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { toast } from "sonner";

function SocialLoginHandler() {
  const dispatch = useAppDispatch();
  const [getProfile] = useLazyGetSingleUserQuery();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("accessToken");

    if (token) {
      localStorage.setItem("accessToken", token);
      Cookies.set("accessToken", token, { expires: 7 });
      try {
        const decoded = jwtDecode(token) as { email?: string };
        if (decoded?.email) {
          getProfile(decoded.email).unwrap().then((res) => {
            if (res.success) {
              dispatch(setCredentials({ token, user: res.data }));
              localStorage.setItem("user", JSON.stringify(res.data));
              
              // Clean URL
              const url = new URL(window.location.href);
              url.searchParams.delete("accessToken");
              url.searchParams.delete("redirect");
              window.history.replaceState({}, document.title, url.pathname);
              
              toast.success(`Welcome back, ${res.data.name}!`);
            }
          }).catch((err) => {
            console.error("Failed to fetch Google user profile", err);
            toast.error("Social login failed. Please try again.");
          });
        }
      } catch (error) {
        console.error("Error decoding Google token", error);
      }
    }
  }, [dispatch, getProfile]);

  return null;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const userString = localStorage.getItem("user");
    if (token) {
      try {
        const user = userString ? JSON.parse(userString) : null;
        store.dispatch(setCredentials({ token, user }));
      } catch (e) {
        console.error("Failed to parse user from localStorage", e);
      }
    }
  }, []);

  return (
    <Provider store={store}>
      <SocialLoginHandler />
      {children}
    </Provider>
  );
}
