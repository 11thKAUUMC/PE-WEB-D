"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "../../stores/auth-store";

// 로그인 후에만 접근할 수 있는 페이지의 공통 Layout
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);

  useEffect(() => {
    // hydration 직후의 초깃값(null)이 아니라 localStorage에서 복원된 값으로 판단
    if (!useAuthStore.getState().accessToken) {
      router.replace("/login");
    }
  }, [accessToken, router]);

  if (!accessToken) return null;

  return children;
}
