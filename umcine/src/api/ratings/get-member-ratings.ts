import { apiClient } from "../api-client";
import type { Rating } from "./models";

// 문서 기준: 인증 없이 조회하며 응답은 평점 배열 그대로 옴
export function getMemberRatings(memberId: number) {
  return apiClient.get(`members/${memberId}/ratings`).json<Rating[]>();
}
