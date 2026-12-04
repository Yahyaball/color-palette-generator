import { defineStore } from "pinia";

export type TToastStatus = "success" | "failure";
export type Size = "wide" | "hug";

export const useToasterStore = defineStore("toaster-store", {
  state: () => ({}),
  actions: {},
});

interface IToast {
  text: string;
  status: TToastStatus;
  id: number;
  size: Size;
}
type ToastPayload = { timeout?: number; text: string; size?: Size };

const defaultTimeout = 1600;

const createToast = (
  text: string,
  status: TToastStatus,
  size: Size,
): IToast => ({
  text,
  status,
  id: Math.random() * 1000,
  size,
});

export default defineStore("toaster-store", {
  state: (): { toasts: IToast[] } => ({
    toasts: [],
  }),
  actions: {
    updateState(payload: ToastPayload, status: TToastStatus) {
      const { text, timeout, size } = payload;
      const toast = createToast(text, status, size ?? "hug");
      this.toasts.push(toast);
      setTimeout(() => {
        this.toasts = this.toasts.filter((t) => t.id !== toast.id);
      }, timeout ?? defaultTimeout);
    },
    success(payload: ToastPayload) {
      this.updateState(payload, "success");
    },
    failure(payload: ToastPayload) {
      this.updateState(payload, "failure");
    },
  },
});
