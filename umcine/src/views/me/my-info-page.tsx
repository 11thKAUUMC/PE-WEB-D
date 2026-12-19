"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getFavorites } from "../../api/favorites/get-favorites";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { MOCK_MEMBER } from "../../data/member";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

export function MyInfoPage() {
  const favoritesQuery = useQuery({
    queryKey: ["favorites", "list"],
    queryFn: getFavorites,
  });

  // 즐겨찾기 응답에는 movieId만 있으므로 영화 정보는 TMDB에서 조회
  // 영화 상세 페이지와 같은 query key를 사용해 캐시를 함께 사용
  const favoriteMovieQueries = useQueries({
    queries: (favoritesQuery.data ?? []).map((favorite) => ({
      queryKey: ["movies", "detail", favorite.movieId],
      queryFn: () => getMovieDetail(favorite.movieId),
      staleTime: 30 * 1000,
    })),
  });

  return (
    <main className="flex flex-col gap-7 px-20 py-6">
      <div className="flex items-center justify-between border-b border-[#E3E6EB] pb-5">
        <h1 className="text-[32px] font-extrabold text-[#111111]">내 정보</h1>
        <Link
          href="/me/edit"
          className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"
        >
          정보 수정
        </Link>
      </div>

      <section className="flex flex-col gap-4 border-b border-[#E3E6EB] pb-6">
        <h2 className="text-base font-bold text-[#111111]">기본 정보</h2>
        <div className="flex items-center gap-6">
          <div className="flex size-[72px] items-center justify-center rounded-full bg-[#E3E6EB]">
            <img src="/icons/person.svg" alt="" className="size-8" />
          </div>
          <dl className="flex gap-[100px]">
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] text-[#9CA3AF]">닉네임</dt>
              <dd className="text-sm font-bold text-[#111111]">{MOCK_MEMBER.nickname}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] text-[#9CA3AF]">이메일</dt>
              <dd className="text-sm font-bold text-[#111111]">{MOCK_MEMBER.email}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-base font-bold text-[#111111]">내 즐겨찾기</h2>
        {favoritesQuery.isPending ? (
          <p className="text-sm text-[#6B7280]">즐겨찾기를 불러오는 중이에요.</p>
        ) : favoritesQuery.isError ? (
          <p className="text-sm text-[#6B7280]">즐겨찾기를 불러오지 못했어요.</p>
        ) : favoritesQuery.data.length === 0 ? (
          <p className="text-sm text-[#6B7280]">아직 즐겨찾기한 영화가 없어요.</p>
        ) : (
          <ul className="flex gap-5">
            {favoritesQuery.data.map((favorite, index) => {
              const movie = favoriteMovieQueries[index]?.data;
              const posterUrl = getTmdbPosterUrl(movie?.poster_path ?? null);

              return (
                <li key={favorite.favoriteId} className="w-[200px]">
                  <Link href={`/movies/${favorite.movieId}`}>
                    <div className="aspect-[7/8] overflow-hidden rounded-xl bg-gray-200">
                      {posterUrl && (
                        <img
                          src={posterUrl}
                          alt={`${movie?.title} 포스터`}
                          className="block size-full object-cover"
                        />
                      )}
                    </div>
                    <h3 className="mt-3 mb-1 text-sm font-bold text-[#111111]">
                      {movie?.title ?? "불러오는 중"}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#9CA3AF]">{movie?.release_date}</p>
                </li>
              );
            })}
          </ul>
        )}
        <nav className="flex items-center justify-center gap-1 py-4">
          <img src="/icons/chevron-left.svg" alt="" className="size-4 opacity-30" />
          <span className="flex size-10 items-center justify-center rounded-lg bg-[#111111] text-sm font-bold text-white">
            1
          </span>
          <img src="/icons/chevron-right.svg" alt="" className="size-4 opacity-30" />
        </nav>
      </section>
    </main>
  );
}
