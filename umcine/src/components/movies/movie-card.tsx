// 영화 한 편의 포스터, 제목, 개봉일을 props로 받아 보여주고 북마크 버튼을 올려둠
import Link from "next/link";
import type { TmdbMovieListItem } from "../../api/movies/models";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";
import { BookmarkButton } from "../bookmark-button";

interface MovieCardProps {
  movie: TmdbMovieListItem;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getTmdbPosterUrl(movie.poster_path);

  return (
    <article>
      <div className="relative aspect-[7/8] overflow-hidden rounded-lg bg-gray-200">
        <Link
          className="block size-full"
          href={`/movies/${movie.id}`}
        >
          {posterUrl ? (
            <img
              className="block size-full object-cover"
              src={posterUrl}
              alt={`${movie.title} 포스터`}
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-gray-200 text-sm text-gray-500">
              이미지 없음
            </div>
          )}
        </Link>
        <div className="absolute top-2.5 right-2.5 rounded-lg bg-white/90 px-2 py-1 text-xs font-bold">
          <BookmarkButton movieId={movie.id} />
        </div>
      </div>
      <h2 className="mt-3 mb-1 text-base font-bold text-[#111111]">
        <Link href={`/movies/${movie.id}`}>
          {movie.title}
        </Link>
      </h2>
      <p className="text-sm text-gray-400">{movie.release_date}</p>
    </article>
  );
}
