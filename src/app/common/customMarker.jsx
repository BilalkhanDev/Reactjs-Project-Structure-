import React from "react";

export default function CustomMarker({ driver, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        cursor: "pointer",
      }}
    >
      {/* Person SVG */}
      <svg
        width="30"
        height="40"
        viewBox="0 0 24 24"
        fill="blue"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="6" r="4" fill="blue" />
        <path
          fill="blue"
          d="M12 12c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z"
        />
      </svg>

      <span
        style={{
          background: "blue",
          color: "white",
          padding: "2px 6px",
          borderRadius: "6px",
          fontSize: "12px",
          marginTop: "2px",
        }}
      >
        {driver.name}
      </span>
    </div>
  );
}
