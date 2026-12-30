"use client";

import { CircleCheck, CircleAlert } from "lucide-react";
import { Toaster } from "react-hot-toast";

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 2400,
        style: {
          background: "#0F172A",
          color: "#FFFFFF",
          borderRadius: "10px",
          padding: "0.7rem 1rem",
          fontSize: "0.92rem",
          fontWeight: 500,
          boxShadow: "none",
          border: "none",
        },
        success: {
          icon: <CircleCheck size={20} aria-hidden="true" />,
        },
        error: {
          icon: <CircleAlert size={20} aria-hidden="true" />,
          style: {
            background: "#DC143C",
            color: "#FFFFFF",
          },
        },
      }}
    />
  );
}
