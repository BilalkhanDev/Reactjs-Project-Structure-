import React, { useEffect, useRef, useState } from "react";

const useGoogleMapsScript = () => {
  const [loaded, setLoaded] = useState(false);
  const apiKey = "AIzaSyD2HySFosBG3gNFwJdV2_yftLA5fTrJm5c"; // ← replace with your key

  useEffect(() => {
    if (window.google?.maps?.places) {
      setLoaded(true);
      return;
    }

    const existing = document.querySelector(
      `script[src*="maps.googleapis.com/maps/api/js?key=${apiKey}"]`
    );
    if (existing) {
      existing.addEventListener("load", () => setLoaded(true));
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => setLoaded(true);
    script.onerror = () => setLoaded(false);
    document.head.appendChild(script);
  }, []);

  return loaded;
};


const getGooglePolyline = () => {
  const loaded = useGoogleMapsScript();

  const mapDivRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const pickupMarkerRef = useRef(null);
  const dropoffMarkerRef = useRef(null);
  const polylineRef = useRef(null);

  const pickupInputRef = useRef(null);
  const dropoffInputRef = useRef(null);
  const pickupAutocompleteRef = useRef(null);
  const dropoffAutocompleteRef = useRef(null);

  const [pickup, setPickup] = useState(null);   
  const [dropoff, setDropoff] = useState(null);

  // Initialize map 
  useEffect(() => {
    if (!loaded || !mapDivRef.current || mapInstanceRef.current) return;

    const center = { lat: 24.8607, lng: 67.0011 }; 
    const map = new window.google.maps.Map(mapDivRef.current, {
      center,
      zoom: 12,
    });

    mapInstanceRef.current = map;
  }, [loaded]);

  // Setup Places Autocomplete on the two inputs
  useEffect(() => {
    if (!loaded || !pickupInputRef.current || !dropoffInputRef.current) return;

    // Autocomplete options
    const options = {
      fields: ["geometry", "formatted_address", "name"],
    };

    pickupAutocompleteRef.current = new window.google.maps.places.Autocomplete(
      pickupInputRef.current,
      options
    );
    dropoffAutocompleteRef.current = new window.google.maps.places.Autocomplete(
      dropoffInputRef.current,
      options
    );

    pickupAutocompleteRef.current.addListener("place_changed", () => {
      const place = pickupAutocompleteRef.current.getPlace();
      const loc = place?.geometry?.location;
      if (loc) setPickup({ lat: loc.lat(), lng: loc.lng() });
    });

    dropoffAutocompleteRef.current.addListener("place_changed", () => {
      const place = dropoffAutocompleteRef.current.getPlace();
      const loc = place?.geometry?.location;
      if (loc) setDropoff({ lat: loc.lat(), lng: loc.lng() });
    });
  }, [loaded]);

  // 3) When pickup/dropoff change → update markers, polyline, and fit bounds
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Update / create pickup marker
    if (pickup) {
      if (!pickupMarkerRef.current) {
        pickupMarkerRef.current = new window.google.maps.Marker({
          map,
          title: "Pickup",
        });
      }
      pickupMarkerRef.current.setPosition(pickup);
    }

    // Update / create dropoff marker
    if (dropoff) {
      if (!dropoffMarkerRef.current) {
        dropoffMarkerRef.current = new window.google.maps.Marker({
          map,
          title: "Dropoff",
        });
      }
      dropoffMarkerRef.current.setPosition(dropoff);
    }

    // Create / update polyline if both points exist
    if (pickup && dropoff) {
      if (!polylineRef.current) {
        polylineRef.current = new window.google.maps.Polyline({
          map,
          geodesic: true,
          strokeColor: "#1a73e8",
          strokeOpacity: 1,
          strokeWeight: 3,
        });
      }
      polylineRef.current.setPath([pickup, dropoff]);

      // Fit bounds to show both points
      const bounds = new window.google.maps.LatLngBounds();
      bounds.extend(pickup);
      bounds.extend(dropoff);
      map.fitBounds(bounds);
    } else if (pickup && !dropoff) {
      // If only pickup is chosen, center on pickup
      map.setCenter(pickup);
      map.setZoom(14);
      if (polylineRef.current) polylineRef.current.setPath([]);
    } else if (!pickup && dropoff) {
      // If only dropoff is chosen, center on dropoff
      map.setCenter(dropoff);
      map.setZoom(14);
      if (polylineRef.current) polylineRef.current.setPath([]);
    } else {
      // No points → clear polyline if present
      if (polylineRef.current) polylineRef.current.setPath([]);
    }
  }, [pickup, dropoff]);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h2 style={{ marginBottom: 12 }}>Pickup & Dropoff</h2>

      {!loaded && <p>Loading Google Maps…</p>}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8, marginBottom: 12 }}>
        <input
          ref={pickupInputRef}
          type="text"
          placeholder="Pickup address"
          style={{ padding: 10, border: "1px solid #ddd", borderRadius: 6 }}
        />
        <input
          ref={dropoffInputRef}
          type="text"
          placeholder="Dropoff address"
          style={{ padding: 10, border: "1px solid #ddd", borderRadius: 6 }}
        />
      </div>

      <div ref={mapDivRef} style={{ width: "100%", height: 500, borderRadius: 8, border: "1px solid #eee" }} />
    </div>
  );
};

export default getGooglePolyline;

