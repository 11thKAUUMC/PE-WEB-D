"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "../../hooks/use-login-mutation";
import { useAuthStore } from "../../stores/auth-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const labelClass = "text-xs font-bold text-[#111111]";
const inputBoxClass =
  "flex h-12 items-center gap-2 rounded-lg border border-[#E3E6EB] bg-white px-3";
const inputClass =
  "min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9CA3AF]";

const DEFAULT_FORM = { email: "", password: "" };

export function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    // 이미 로그인한 상태로 들어오면 영화 목록으로 이동
    if (useAuthStore.getState().accessToken) {
      router.replace("/");
    }
  }, [router]);

  const loginMutation = useLoginMutation();
  const canSubmit = EMAIL_REGEX.test(form.email.trim()) && form.password.length > 0;

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || loginMutation.isPending) return;

    loginMutation.mutate({
      email: form.email.trim(),
      password: form.password,
    });
  };

  return (
    <main className="flex min-h-[calc(100vh-91px-60px)] items-center justify-center px-4 pb-20">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex w-full max-w-[430px] flex-col gap-4"
      >
        <h1 className="text-[32px] font-extrabold text-[#111111]">로그인</h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            이메일
          </label>
          <div className={inputBoxClass}>
            <img src="/icons/mail.svg" alt="" className="size-4" />
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              className={inputClass}
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className={labelClass}>
            비밀번호
          </label>
          <div className={inputBoxClass}>
            <img src="/icons/lock.svg" alt="" className="size-4" />
            <input
              id="password"
              type="password"
              placeholder="비밀번호"
              className={inputClass}
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
            />
          </div>
        </div>

        <button
          type="submit"
          className="h-12 cursor-pointer rounded-lg bg-blue-600 text-sm font-bold text-white hover:bg-blue-700"
          disabled={!canSubmit || loginMutation.isPending}
        >
          {loginMutation.isPending ? "로그인 중" : "로그인"}
        </button>

        <p className="text-center text-xs text-[#6B7280]">
          처음이신가요?{" "}
          <Link href="/signup" className="font-bold text-blue-600">
            회원가입
          </Link>
        </p>
      </form>
    </main>
  );
}
