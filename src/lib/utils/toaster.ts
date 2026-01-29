import toast, { type Renderable, type ToastOptions } from "svelte-french-toast";

const toaster = {
  toast: toast,

  success: (message: Renderable, options?: ToastOptions) => {
    const defaultOptions: ToastOptions = {
      style: "background-color: rgb(134,239,172,0.1); border-color: rgb(74,222,128,0.1);",
      ...options
    };

    return toast.success(message, defaultOptions);
  },

  warning: (message: Renderable, options?: ToastOptions) => {
    const defaultOptions: ToastOptions = {
      style: "border-color: rgb(251,191,36,0.1); background-color: rgb(252,211,77,0.1);",
      icon: "⚠️",
      ...options
    };

    return toast(message, defaultOptions);
  },

  error: (message: Renderable, options?: ToastOptions) => {
    const defaultOptions: ToastOptions = {
      style: "border-color: rgb(248,113,113,0.1); background-color: rgb(252,165,165,0.1);",
      ...options
    };

    return toast.error(message, defaultOptions);
  },

  loading: toast.loading,
  custom: toast.custom,
  dismiss: toast.dismiss,
  remove: toast.remove,
  promise: toast.promise
};

export default toaster;
