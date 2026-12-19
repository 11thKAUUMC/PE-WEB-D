import { authApi } from "../auth-api";
import type { RatingResponse } from "./models";

// comment를 빼고 보내면 기존 후기가 null로 바뀜 (전체 교체)
export interface UpdateRatingRequest {
  score: number;
  comment?: string;
}

export function updateRating(ratingId: number, body: UpdateRatingRequest) {
  return authApi.patch(`ratings/${ratingId}`, { json: body }).json<RatingResponse>();
}
