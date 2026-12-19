"use client";

// 페이지 맨 위 로고와 메뉴 영역을 보여줌
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getMe } from "../../api/members/me";
import { useAuthStore } from "../../stores/auth-store";
import { cn } from "../../utils/cn";

const navLinkClass = "text-base font-medium text-[#6B7280] hover:text-[#111111]";
const activeNavLinkClass = "font-bold text-[#111111] underline underline-offset-[6px]";

export function Header() {
  const pathname = usePathname();
  const isMoviesActive = pathname === "/" || pathname.startsWith("/movies");
  const isSearchActive = pathname.startsWith("/search");
  const isMeActive = pathname.startsWith("/me");
  const accessToken = useAuthStore((state) => state.accessToken);
  const meQuery = useQuery({
    queryKey: ["members", "me"],
    queryFn: getMe,
    enabled: Boolean(accessToken),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  return (
    <header className="flex items-center justify-between border-b border-[#E3E6EB] bg-white px-20 py-6">
      <div className="flex items-center gap-11">
        <Link href="/" className="flex items-center gap-2 text-[22px] font-extrabold text-[#111111]">
          <span className="flex size-8 items-center justify-center rounded-lg border-2 border-[#111111]">
            <img src="/icons/movie.svg" alt="" className="size-5" />
          </span>
          UMCine
        </Link>
        <nav className="flex gap-8">
          <Link href="/" className={cn(navLinkClass, isMoviesActive && activeNavLinkClass)}>
            영화
          </Link>
          <Link href="/search" className={cn(navLinkClass, isSearchActive && activeNavLinkClass)}>
            검색
          </Link>
          <Link href="/me" className={cn(navLinkClass, isMeActive && activeNavLinkClass)}>
            내 정보
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/search"
          aria-label="검색"
          className="flex size-[42px] items-center justify-center rounded-lg border border-[#E3E6EB] hover:bg-[#F3F4F6]"
        >
          <img src="/icons/search.svg" alt="" className="size-5" />
        </Link>
        {!accessToken ? (
          <Link href="/login">로그인</Link>
        ) : meQuery.isLoading ? (
          <span className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />
        ) : (
          <Link href="/me">마이페이지</Link>
        )}
      </div>
    </header>
  );
}
