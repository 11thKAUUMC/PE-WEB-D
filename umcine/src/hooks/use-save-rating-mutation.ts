import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRating } from "../api/ratings/create-rating";
import { updateRating } from "../api/ratings/update-rating";

interface SaveRatingVariables {
  movieId: number;
  ratingId: number | null;
  score: number;
  comment: string;
}

export function useSaveRatingMutation(memberId: number | null) {
  const queryClient = useQueryClient();

  return useMutation({
    // 이미 남긴 평점이 있으면 수정, 없으면 등록
    mutationFn: ({ movieId, ratingId, score, comment }: SaveRatingVariables) => {
      const body = { score, comment: comment || undefined };
      return ratingId === null
        ? createRating({ movieId, ...body })
        : updateRating(ratingId, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", memberId, "ratings"] });
      alert("평점을 저장했어요.");
    },
    onError: () => {
      alert("평점 저장에 실패했어요. 다시 시도해 주세요.");
    },
  });
}
