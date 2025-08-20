import React, { useState } from "react";

export default function CustomMarker({ driver }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div
      style={{
        width: 50,
        height: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        position: "relative",
      }}
    >
      {/* Marker SVG */}
      {/* <svg
        width="30"
        height="40"
        viewBox="0 0 24 24"
        fill="blue"
        xmlns="http://www.w3.org/2000/svg"
        onClick={() => setShowInfo(true)}
      >
        <circle cx="12" cy="6" r="4" fill="blue" />
        <path
          fill="blue"
          d="M12 12c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z"
        />
      </svg> */}
       <img
        width="30"
        height="40"
        viewBox="0 0 24 24"
        fill="blue"
        src="/public/fleetio.png" 
        alt="marker"
        style={{ width: 30, height: 40 }}
        onClick={() => setShowInfo(true)}
      />

      <span
        style={{
          background: "red",
          color: "white",
          padding: "2px 6px",
          borderRadius: "6px",
          fontSize: "12px",
          marginTop: "2px",
        }}
      >
        {driver.name}
      </span>

      {/* Info Window */}
      {showInfo && (
        <div
          style={{
            position: "absolute",
            bottom: "65px",
            left: "-40px",
            width: "150px",
            padding: "6px 10px 6px 6px",
            backgroundColor: "white",
            boxShadow: "0px 0px 8px rgba(0,0,0,0.3)",
            borderRadius: "6px",
            textAlign: "center",
            zIndex: 1000,
          }}
        >
          {/* Close Button */}
          <button
            onClick={() => setShowInfo(false)}
            style={{
              position: "absolute",
              top: "2px",
              right: "4px",
              border: "none",
              background: "transparent",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            ×
          </button>

          <strong>{driver.name}</strong>
          <div>ID: {driver.id}</div>
          <div>Lat: {driver.lat.toFixed(4)}</div>
          <div>Lng: {driver.lng.toFixed(4)}</div>
        </div>
      )}
    </div>
  );
}
