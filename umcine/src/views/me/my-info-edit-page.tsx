"use client";

import { useState } from "react";
import { MOCK_MEMBER } from "../../data/member";
import { useUpdateMeMutation } from "../../hooks/use-update-me-mutation";

const labelClass = "text-xs font-bold text-[#111111]";
const inputBoxClass =
  "flex h-11 items-center rounded-lg border border-[#E3E6EB] bg-white px-4";
const inputClass =
  "min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9CA3AF]";

export function MyInfoEditPage() {
  const [form, setForm] = useState({ nickname: MOCK_MEMBER.nickname });

  const updateMeMutation = useUpdateMeMutation();
  const nickname = form.nickname.trim();
  const canSubmit = nickname.length >= 2 && nickname.length <= 12;

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || updateMeMutation.isPending) return;

    updateMeMutation.mutate({ nickname });
  };

  return (
    <main className="flex min-h-[calc(100vh-91px-60px)] flex-col gap-8 px-20 py-6">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-[32px] font-extrabold text-[#111111]">내 정보 수정</h1>
            <p className="text-xs text-[#6B7280]">
              닉네임과 프로필 이미지만 변경할 수 있어요.
            </p>
          </div>
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"
            disabled={!canSubmit || updateMeMutation.isPending}
          >
            {updateMeMutation.isPending ? "저장 중" : "저장"}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center gap-1 pt-6">
            <div className="relative size-[72px]">
              <div className="flex size-full items-center justify-center rounded-full bg-[#E3E6EB]">
                <img src="/icons/person.svg" alt="" className="size-8" />
              </div>
              <button
                type="button"
                aria-label="프로필 이미지 변경"
                className="absolute right-0 bottom-0 flex size-6 cursor-pointer items-center justify-center rounded-full border-2 border-[#17191E] bg-white"
              >
                <img src="/icons/edit.svg" alt="" className="size-3" />
              </button>
            </div>
            <span className="mt-2 text-sm font-bold text-[#111111]">프로필 이미지</span>
            <span className="text-[10px] text-[#9CA3AF]">선택 사항 · 최대 5MB</span>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="nickname" className={labelClass}>
                닉네임
              </label>
              <div className={inputBoxClass}>
                <input
                  id="nickname"
                  type="text"
                  className={inputClass}
                  value={form.nickname}
                  onChange={(e) => setForm({ nickname: e.target.value })}
                />
                <button
                  type="button"
                  className="cursor-pointer text-xs font-bold text-blue-600"
                >
                  중복 확인
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className={labelClass}>이메일</span>
              <div className={`${inputBoxClass} text-sm`}>{MOCK_MEMBER.email}</div>
            </div>
          </div>
        </div>
      </form>

      <section className="mt-auto flex items-center justify-between rounded-lg border border-red-600 bg-red-50 px-6 py-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-bold text-red-700">회원 탈퇴</h2>
          <p className="text-[11px] text-red-700">
            탈퇴하면 작성한 평점, 후기와 즐겨찾기가 모두 삭제되며 복구할 수 없습니다.
          </p>
        </div>
        <button
          type="button"
          className="h-10 cursor-pointer rounded-lg border border-red-600 bg-white px-4 text-sm font-bold text-red-700"
        >
          회원 탈퇴
        </button>
      </section>
    </main>
  );
}
