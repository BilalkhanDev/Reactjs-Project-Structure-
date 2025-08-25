// src/components/CustomToast.js
import { toast } from "react-toastify";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
// #407d58

export const customToast = {
success: (message) =>
  toast.success(message, {
    icon: (
      <CheckCircleIcon
        className="w-6 h-6"
        style={{ color: "#407d58" }} 
      />
    ),
  }),


  error: (message) =>
    toast(message, {
      icon: <ExclamationCircleIcon className="w-6 h-6 text-red-500" />,
      className:
        "bg-red-50 text-red-700 border border-red-200 rounded-lg shadow",
    }),

  info: (message) =>
    toast(message, {
      icon: <InformationCircleIcon className="w-6 h-6 text-indigo-500" />,
      className:
        "bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg shadow",
    }),

  warning: (message) =>
    toast(message, {
      icon: <ExclamationTriangleIcon className="w-6 h-6 text-yellow-500" />,
      className:
        "bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-lg shadow",
    }),
};

