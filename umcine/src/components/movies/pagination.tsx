// 목록 아래의 페이지 번호와 이전/다음 버튼을 보여줍니다.
import { cn } from "../../utils/cn";

const PAGE_BUTTON_COUNT = 5;

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const firstPage = Math.floor((page - 1) / PAGE_BUTTON_COUNT) * PAGE_BUTTON_COUNT + 1;
  const lastPage = Math.min(firstPage + PAGE_BUTTON_COUNT - 1, totalPages);
  const pageNumbers = Array.from(
    { length: lastPage - firstPage + 1 },
    (_, index) => firstPage + index,
  );

  return (
    <nav className="flex items-center justify-center gap-1 py-4">
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center disabled:cursor-default disabled:opacity-30"
        aria-label="이전 페이지"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <img src="/icons/chevron-left.svg" alt="" className="size-4" />
      </button>
      {pageNumbers.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          className={cn(
            "size-10 cursor-pointer rounded-lg text-sm font-bold text-[#4B5563]",
            pageNumber === page && "bg-[#111111] text-white",
          )}
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}
      <button
        type="button"
        className="flex size-10 cursor-pointer items-center justify-center disabled:cursor-default disabled:opacity-30"
        aria-label="다음 페이지"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <img src="/icons/chevron-right.svg" alt="" className="size-4" />
      </button>
    </nav>
  );
}
