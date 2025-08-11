import { useEffect, useState } from "react";

const useGoogleMapsScript = () => {
  const [loaded, setLoaded] = useState(false);
  const apiKey = "AIzaSyD2HySFosBG3gNFwJdV2_yftLA5fTrJm5c"; // replace with your key

  useEffect(() => {
    // If already loaded
    if (window.google?.maps?.places) {
      console.log("✅ Google Maps API already loaded");
      setLoaded(true);
      return;
    }

    // Check if script already exists
    const existingScript = document.querySelector(
      `script[src*="maps.googleapis.com/maps/api/js?key=${apiKey}"]`
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => setLoaded(true));
      return;
    }

    // Create and append script
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      console.log("✅ Google Maps API loaded");
      setLoaded(true);
    };
    script.onerror = () => {
      console.error("❌ Failed to load Google Maps API");
      setLoaded(false);
    };

    document.head.appendChild(script);
  }, []);

  return loaded;
};

export default useGoogleMapsScript;
