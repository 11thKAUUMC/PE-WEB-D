"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { searchMovies } from "../../api/movies/search-movies";
import { BookmarkButton } from "../../components/bookmark-button";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";

export function SearchPage() {
  const query = useSearchParams().get("query") ?? undefined;
  const normalizedQuery = query?.trim() ?? "";
  const router = useRouter();
  const [searchText, setSearchText] = useState(query ?? "");

  const searchQuery = useQuery({
    queryKey: ["movies", "search", { query: normalizedQuery }],
    queryFn: () => searchMovies({ query: normalizedQuery }),
    enabled: normalizedQuery.length > 0,
  });

  const searchResults = searchQuery.data?.results ?? [];

  useEffect(() => {
    setSearchText(query ?? "");
  }, [query]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = searchText.trim();
    router.push(nextQuery ? `/search?query=${encodeURIComponent(nextQuery)}` : "/search");
  }

  return (
    <main>
      <h1>영화 검색</h1>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="검색어"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button type="submit">검색</button>
      </form>

      {normalizedQuery && <h2>‘{query}’ 검색 결과</h2>}
      {!normalizedQuery ? (
        <p>검색어를 입력해 주세요.</p>
      ) : searchQuery.isLoading ? (
        <p>검색 결과를 불러오는 중이에요.</p>
      ) : searchQuery.isError ? (
        <p>검색 결과를 불러오지 못했어요.</p>
      ) : searchQuery.isSuccess && searchResults.length === 0 ? (
        <p>검색 결과가 없어요.</p>
      ) : (
        <>
          <p>영화 {searchResults.length}편</p>
          <ul>
            {searchResults.map((movie) => (
              <li key={movie.id}>
                {getTmdbPosterUrl(movie.poster_path) ? (
                  <img
                    src={getTmdbPosterUrl(movie.poster_path)!}
                    alt={`${movie.title} 포스터`}
                  />
                ) : (
                  <div className="bg-gray-200">이미지 없음</div>
                )}
                <h3>{movie.title}</h3>
                <p>{movie.original_title}</p>
                <p>{movie.release_date}</p>
                <p>{movie.overview}</p>
                <BookmarkButton movieId={movie.id} />
                <Link href={`/movies/${movie.id}`}>상세 보기</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
