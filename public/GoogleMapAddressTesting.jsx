import React, { useState, useEffect, useCallback } from "react";
import { Map, Marker, AdvancedMarker } from "@vis.gl/react-google-maps"; 
import { Button } from "components/button";
import { Input } from "components/input";
import CustomMarker from "../src/app/common/customMarker";

const defaultCenter = { lat: 40.7128, lng: -74.006 };

function GoogleMapAddressTesting({ onDone, initialPosition, drivers = [] }) {
  const safeInitialPosition =
    initialPosition &&
    initialPosition.lat != null &&
    initialPosition.lng != null
      ? { lat: Number(initialPosition.lat), lng: Number(initialPosition.lng) }
      : defaultCenter;

  const [markerPosition, setMarkerPosition] = useState(safeInitialPosition);
  const [address, setAddress] = useState("");
  const [googleLoaded, setGoogleLoaded] = useState(false);

  useEffect(() => {
    if (googleLoaded && initialPosition?.lat && initialPosition?.lng) {
      getAddressFromLatLng(initialPosition.lat, initialPosition.lng)
        .then((result) => setAddress(result.formattedAddress))
        .catch(console.error);
    }
  }, [googleLoaded, initialPosition]);

  const getAddressFromLatLng = async (lat, lng) => {
    return new Promise((resolve, reject) => {
      if (!window.google || !window.google.maps) return reject("Google maps not loaded");
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results[0]) {
          const formattedAddress = results[0].formatted_address;
          resolve({ formattedAddress });
        } else reject(status);
      });
    });
  };

  const handleDragEnd = useCallback((event) => {
    if (!event.latLng) return;
    const newPos = { lat: event.latLng.lat(), lng: event.latLng.lng() };
    setMarkerPosition(newPos);
    getAddressFromLatLng(newPos.lat, newPos.lng)
      .then((result) => setAddress(result.formattedAddress))
      .catch(console.error);
  }, []);

  const handleDone = async () => {
    try {
      const result = await getAddressFromLatLng(markerPosition.lat, markerPosition.lng);
      onDone?.({
        address: result.formattedAddress,
        lat: markerPosition.lat,
        lng: markerPosition.lng,
      });
    } catch (err) {
      console.error("Geocoding failed:", err);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Input value={address} placeholder="Pickup address" readOnly />
        <Button type="button" onClick={handleDone} className="px-4 py-2 bg-blue-600 text-white rounded">
          Done
        </Button>
      </div>

      <Map
  mapId="AIzaSyD2HySFosBG3gNFwJdV2_yftLA5fTrJm5c"
  style={{ width: "100%", height: "400px" }}
  defaultCenter={markerPosition}
  defaultZoom={15}
  onLoad={() => setGoogleLoaded(true)}
>
  <Marker position={markerPosition} draggable onDragEnd={handleDragEnd} />

  {drivers.map((driver) => (
    <AdvancedMarker
      key={driver.id}
      position={{ lat: driver.lat, lng: driver.lng }}
    >
      <CustomMarker driver={driver} />
    </AdvancedMarker>
  ))}
</Map>

    </div>
  );
}

export default GoogleMapAddressTesting;
