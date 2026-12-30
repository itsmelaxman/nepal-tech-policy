"use client";

import { Toaster } from "react-hot-toast";

export function AppToaster() {
  return (
    <Toaster
      position="top-center"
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
          iconTheme: {
            primary: "#FFFFFF",
            secondary: "#003893",
          },
        },
        error: {
          style: {
            background: "#DC143C",
            color: "#FFFFFF",
          },
        },
      }}
    />
  );
}
