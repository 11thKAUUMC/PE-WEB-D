import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavorite } from "../api/favorites/add-favorite";
import { removeFavorite } from "../api/favorites/remove-favorite";

interface ToggleFavoriteVariables {
  movieId: number;
  isFavorite: boolean;
}

export function useToggleFavoriteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    // 현재 즐겨찾기 상태에 따라 등록 또는 해제 요청
    mutationFn: async ({ movieId, isFavorite }: ToggleFavoriteVariables) => {
      if (isFavorite) {
        await removeFavorite(movieId);
      } else {
        await addFavorite({ movieId });
      }
    },
    onSuccess: (_response, { movieId, isFavorite }) => {
      // 응답으로 바뀐 상태를 알 수 있으므로 여부 캐시는 직접 갱신
      queryClient.setQueryData<boolean>(["favorites", "status", movieId], !isFavorite);
      // 마이페이지 목록은 다시 조회
      queryClient.invalidateQueries({ queryKey: ["favorites", "list"] });
    },
    onError: () => {
      alert("즐겨찾기 변경에 실패했어요. 다시 시도해 주세요.");
    },
  });
}
