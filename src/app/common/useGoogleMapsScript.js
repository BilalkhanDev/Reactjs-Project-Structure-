import { useEffect, useState } from "react";

const useGoogleMapsScript = () => {
  const [loaded, setLoaded] = useState(false);
  const apiKey = "AIzaSyD2HySFosBG3gNFwJdV2_yftLA5fTrJm5c";

  useEffect(() => {
    if (window.google?.maps?.places) {
      setLoaded(true);
      return;
    }

    const existingScript = document.querySelector(
      `script[src*="maps.googleapis.com/maps/api/js?key=${apiKey}"]`
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => setLoaded(true));
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      setLoaded(true);
    };
    script.onerror = () => {
      setLoaded(false);
    };

    document.head.appendChild(script);
  }, []);

  return loaded;
};

export default useGoogleMapsScript;
