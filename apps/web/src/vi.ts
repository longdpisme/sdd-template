import type { GreetingState } from "./greeting-state.ts";

export const vi = {
  title: "App mẫu",
  name: "Tên của bạn",
  submit: "Chào",
};

export function messageOf(state: GreetingState): string {
  switch (state.kind) {
    case "idle":
      return "";
    case "loading":
      return "Đang gửi...";
    case "failed":
      return "Không kết nối được. Thử lại nhé.";
    case "greeted":
      return `Chào ${state.name}!`;
    case "rejected":
      return state.reason === "empty"
        ? "Hãy nhập tên."
        : "Tên dài quá, tối đa 40 ký tự.";
  }
}
