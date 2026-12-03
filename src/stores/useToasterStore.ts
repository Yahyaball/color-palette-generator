import { defineStore } from "pinia";

export type TToastStatus = "success" | "failure";

export const useToasterStore = defineStore("toaster-store", {
  state: () => ({}),
  actions: {},
});

interface IToast {
  text: string;
  status: TToastStatus;
  id: number;
}
type ToastPayload = { timeout?: number; text: string };

const defaultTimeout = 1600;

const createToast = (text: string, status: TToastStatus): IToast => ({
  text,
  status,
  id: Math.random() * 1000,
});

export default defineStore("toaster-store", {
  state: (): { toasts: IToast[] } => ({
    toasts: [],
  }),
  actions: {
    updateState(payload: ToastPayload, status: TToastStatus) {
      const { text, timeout } = payload;
      const toast = createToast(text, status);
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
