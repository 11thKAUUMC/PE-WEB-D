"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getMemberRatings } from "../../api/ratings/get-member-ratings";
import type { Rating } from "../../api/ratings/models";
import { useDeleteRatingMutation } from "../../hooks/use-delete-rating-mutation";
import { useSaveRatingMutation } from "../../hooks/use-save-rating-mutation";
import { useAuthStore } from "../../stores/auth-store";
import { getMemberIdFromToken } from "../../utils/auth/get-member-id-from-token";

const STAR_COUNT = 5;
const COMMENT_MAX_LENGTH = 500;

interface MyRatingSectionProps {
  movieId: number;
}

export function MyRatingSection({ movieId }: MyRatingSectionProps) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const memberId = getMemberIdFromToken(accessToken);

  const ratingsQuery = useQuery({
    queryKey: ["members", memberId, "ratings"],
    queryFn: () => getMemberRatings(memberId!),
    enabled: memberId !== null,
  });

  const myRating = ratingsQuery.data?.find((rating) => rating.movieId === movieId) ?? null;

  return (
    <section className="w-[360px] shrink-0 border-l border-[#E3E6EB] pl-8">
      <h2 className="text-base font-bold text-[#111111]">내 평점</h2>
      <p className="mt-1 text-xs text-[#9CA3AF]">별점은 필수, 후기는 선택이에요.</p>

      {ratingsQuery.isLoading ? (
        <p className="mt-3 text-sm text-[#6B7280]">내 평점을 불러오는 중이에요.</p>
      ) : (
        // 불러온 평점이 바뀌면 입력값을 그 평점으로 다시 시작
        <MyRatingForm
          key={myRating?.ratingId ?? "new"}
          movieId={movieId}
          memberId={memberId}
          myRating={myRating}
        />
      )}
    </section>
  );
}

interface MyRatingFormProps {
  movieId: number;
  memberId: number | null;
  myRating: Rating | null;
}

function MyRatingForm({ movieId, memberId, myRating }: MyRatingFormProps) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [score, setScore] = useState(myRating?.score ?? 0);
  const [comment, setComment] = useState(myRating?.comment ?? "");

  const saveRatingMutation = useSaveRatingMutation(memberId);
  const deleteRatingMutation = useDeleteRatingMutation(memberId);
  const isPending = saveRatingMutation.isPending || deleteRatingMutation.isPending;
  const canSave = score >= 1 && score <= STAR_COUNT && !isPending;

  const handleSave = () => {
    if (!accessToken) {
      router.push("/login");
      return;
    }
    if (!canSave) return;

    saveRatingMutation.mutate({
      movieId,
      ratingId: myRating?.ratingId ?? null,
      score,
      comment: comment.trim(),
    });
  };

  const handleDelete = () => {
    if (!myRating || isPending) return;
    deleteRatingMutation.mutate(myRating.ratingId);
  };

  return (
    <>
      <div className="mt-3 flex gap-2">
        {Array.from({ length: STAR_COUNT }, (_, index) => {
          const starScore = index + 1;
          return (
            <button
              key={starScore}
              type="button"
              className="flex size-8 cursor-pointer items-center justify-center rounded-md border border-[#E3E6EB] bg-white"
              aria-label={`${starScore}점`}
              aria-pressed={score === starScore}
              onClick={() => setScore(starScore)}
            >
              <img
                src={starScore <= score ? "/icons/star.svg" : "/icons/star-outline.svg"}
                alt=""
                className="size-4"
              />
            </button>
          );
        })}
      </div>

      <textarea
        className="mt-3 h-[100px] w-full resize-none rounded-lg border border-[#E3E6EB] bg-white p-3 text-sm placeholder:text-[#9CA3AF]"
        aria-label="후기"
        placeholder="영화를 보고 느낀 점을 남겨보세요."
        maxLength={COMMENT_MAX_LENGTH}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button
        type="button"
        className="mt-2 h-10 w-full cursor-pointer rounded-lg bg-[#111111] text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
        disabled={Boolean(accessToken) && !canSave}
        onClick={handleSave}
      >
        {saveRatingMutation.isPending ? "저장 중" : "평점 저장"}
      </button>

      {myRating && (
        <button
          type="button"
          className="mt-2 h-10 w-full cursor-pointer rounded-lg border border-[#E3E6EB] bg-white text-sm font-bold text-[#111111] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isPending}
          onClick={handleDelete}
        >
          {deleteRatingMutation.isPending ? "삭제 중" : "평점 삭제"}
        </button>
      )}
    </>
  );
}
