// 페이지 맨 아래 TMDB 출처 표기를 보여줌
export function Footer() {
  return (
    <footer className="flex items-center justify-end gap-2 border-t border-[#E3E6EB] bg-white px-20 py-4 text-xs text-[#6B7280]">
      <img src="/images/logos/tmdb-logo.svg" alt="TMDB" className="h-3" />
      <p>
        This product uses the TMDB API but is not endorsed or certified by{" "}
        <a
          href="https://www.themoviedb.org"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          TMDB
        </a>
        .
      </p>
    </footer>
  );
}
