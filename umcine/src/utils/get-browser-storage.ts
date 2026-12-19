import type { StateStorage } from "zustand/middleware";

const serverStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

// localStorage는 브라우저에만 있으므로 서버에서는 아무 일도 하지 않는 저장소를 사용
export function getBrowserStorage(): StateStorage {
  return typeof window === "undefined" ? serverStorage : localStorage;
}
