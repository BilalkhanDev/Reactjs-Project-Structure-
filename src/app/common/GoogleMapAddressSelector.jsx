import React, { useState, useEffect, useCallback } from "react";
import { Map, Marker } from "@vis.gl/react-google-maps";
import { Button } from "components/button";
import { Input } from "components/input";

const defaultCenter = { lat: 40.7128, lng: -74.006 };

const GoogleMapAddressSelector = ({ onDone, initialPosition }) => {
  const safeInitialPosition =
    initialPosition &&
    initialPosition.lat != null &&
    initialPosition.lng != null
      ? { lat: Number(initialPosition.lat), lng: Number(initialPosition.lng) }
      : defaultCenter;

  const [markerPosition, setMarkerPosition] = useState(safeInitialPosition);
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (initialPosition?.lat && initialPosition?.lng) {
      getAddressFromLatLng(initialPosition.lat, initialPosition.lng)
        .then((result) => setAddress(result.formattedAddress))
        .catch(console.error);
    }
  }, [initialPosition]);

  const getAddressFromLatLng = async (lat, lng) => {
    return new Promise((resolve, reject) => {
      if (lat == null || lng == null) return reject("Invalid coordinates");

      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results[0]) {
          const formattedAddress = results[0].formatted_address;
          const components = results[0].address_components;

          let city = "", state = "", zip = "";
          components.forEach((c) => {
            if (c.types.includes("locality")) city = c.long_name;
            if (c.types.includes("administrative_area_level_1")) state = c.long_name;
            if (c.types.includes("postal_code")) zip = c.long_name;
          });

          resolve({ formattedAddress, city, state, zip });
        } else {
          reject(status);
        }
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
        city: result.city,
        state: result.state,
        zip: result.zip,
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

      <Map style={{ width: "100%", height: "400px" }} defaultCenter={markerPosition} defaultZoom={15}>
        <Marker position={markerPosition} draggable onDragEnd={handleDragEnd} />
      </Map>
    </div>
  );
}

export default GoogleMapAddressSelector;
