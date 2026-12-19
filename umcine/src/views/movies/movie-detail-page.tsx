"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getFavoriteStatus } from "../../api/favorites/get-favorite-status";
import { getMovieDetail } from "../../api/movies/get-movie-detail";
import { MyRatingSection } from "../../components/movies/my-rating-section";
import { useToggleFavoriteMutation } from "../../hooks/use-toggle-favorite-mutation";
import { useAuthStore } from "../../stores/auth-store";
import { getMovieDetailErrorMessage } from "../../utils/movies/get-movie-detail-error-message";
import { getTmdbBackdropUrl, getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

function formatRuntime(runtime: number | null) {
  if (runtime === null) return "상영 시간 정보가 없어요.";

  return `${Math.floor(runtime / 60)}시간 ${runtime % 60}분`;
}

export function MovieDetailPage() {
  const { movieId: movieIdParam } = useParams<{ movieId: string }>();
  const movieId = Number(movieIdParam);
  const isValidMovieId = Number.isInteger(movieId) && movieId > 0;

  const movieDetailQuery = useQuery({
    queryKey: ["movies", "detail", movieId],
    queryFn: () => getMovieDetail(movieId),
    enabled: isValidMovieId,
    staleTime: 30 * 1000,
  });

  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const favoriteStatusQuery = useQuery({
    queryKey: ["favorites", "status", movieId],
    queryFn: () => getFavoriteStatus(movieId),
    enabled: isValidMovieId && Boolean(accessToken),
  });
  const isFavorite = favoriteStatusQuery.data ?? false;
  const toggleFavoriteMutation = useToggleFavoriteMutation();

  const handleToggleFavorite = () => {
    if (!accessToken) {
      router.push("/login");
      return;
    }
    if (favoriteStatusQuery.isPending || toggleFavoriteMutation.isPending) return;

    toggleFavoriteMutation.mutate({ movieId, isFavorite });
  };

  const backdropUrl = getTmdbBackdropUrl(movieDetailQuery.data?.backdrop_path ?? null);
  const posterUrl = getTmdbPosterUrl(movieDetailQuery.data?.poster_path ?? null);

  return (
    <>
      {!isValidMovieId ? (
        <main className="px-20 py-24 text-center text-[#6B7280]">올바르지 않은 영화 번호예요.</main>
      ) : movieDetailQuery.isPending ? (
        <main className="px-20 py-24 text-center text-[#6B7280]">영화 상세 정보를 불러오는 중이에요.</main>
      ) : movieDetailQuery.isError ? (
        <main className="px-20 py-24 text-center text-[#6B7280]">
          {getMovieDetailErrorMessage(movieDetailQuery.error)}
        </main>
      ) : (
        <main>
          {/* div.detail-stage: 1440 x 360 */}
          <div className="relative flex h-[360px] flex-col justify-between overflow-hidden px-20 py-8 text-white">
            {backdropUrl ? (
              <img
                className="absolute inset-0 size-full object-cover"
                src={backdropUrl}
                alt=""
                aria-hidden="true"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-sm text-gray-500">
                이미지 없음
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

            <Link href="/" className="relative flex w-fit items-center gap-1 text-sm font-medium">
              <img src="/icons/chevron-left.svg" alt="" className="size-4 brightness-0 invert" />
              영화 목록
            </Link>

            <div className="relative">
              <h1 className="text-[40px] leading-tight font-extrabold">{movieDetailQuery.data.title}</h1>
              <p className="mt-1 text-sm text-white/80">{movieDetailQuery.data.original_title}</p>
              <p className="mt-2 flex gap-3 text-sm font-semibold">
                <span>{movieDetailQuery.data.release_date}</span>
                <span>{movieDetailQuery.data.genres.map((genre) => genre.name).join(", ")}</span>
                <span>{formatRuntime(movieDetailQuery.data.runtime)}</span>
              </p>
            </div>
          </div>

          {/* main.container: padding 24 / 80 */}
          <div className="flex gap-8 px-20 py-6">
            <section className="flex flex-1 gap-8">
              {posterUrl ? (
                <img
                  className="aspect-[7/10] w-[200px] shrink-0 rounded-lg object-cover shadow-lg"
                  src={posterUrl}
                  alt={`${movieDetailQuery.data.title} 포스터`}
                />
              ) : (
                <div className="flex aspect-[7/10] w-[200px] shrink-0 items-center justify-center rounded-lg bg-gray-200 text-sm text-gray-500 shadow-lg">
                  이미지 없음
                </div>
              )}
              <div>
                <h2 className="text-lg font-bold text-[#111111]">{movieDetailQuery.data.tagline}</h2>
                <p className="mt-3 text-sm leading-6 text-[#4B5563]">{movieDetailQuery.data.overview}</p>
                <button
                  type="button"
                  className="mt-4 flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white"
                  aria-pressed={isFavorite}
                  disabled={toggleFavoriteMutation.isPending}
                  onClick={handleToggleFavorite}
                >
                  <img
                    src={isFavorite ? "/icons/bookmark.svg" : "/icons/bookmark-outline.svg"}
                    alt=""
                    className="size-4 brightness-0 invert"
                  />
                  즐겨찾기
                </button>
              </div>
            </section>

            <MyRatingSection movieId={movieId} />
          </div>
        </main>
      )}
    </>
  );
}
