import { useEffect, useRef } from "react";
import useGoogleMapsScript from "./useGoogleMapsScript";

const GooglePlaceAutocomplete = ({
  value,
  onChange,
  radius,
  onPlaceSelect,
  onInvalidAddress,
  placeholder = "Enter address",
  className = "",
}) => {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const isScriptLoaded = useGoogleMapsScript();
  const selectedPlaceRef = useRef(null);

  useEffect(() => {
    if (!isScriptLoaded || !inputRef.current || !window.google?.maps?.places) {
      return;
    }

    const options = radius ? setupOptions(radius) : {};

    autocompleteRef.current = new window.google.maps.places.Autocomplete(
      inputRef.current,
      {
        fields: ["address_components", "formatted_address", "geometry"],
        ...options,
      }
    );

    autocompleteRef.current.addListener("place_changed", () => {
      const place = autocompleteRef.current.getPlace();
      if (!place?.geometry) {
        onInvalidAddress?.(inputRef.current.value);
        return;
      }
      onPlaceSelect?.({
        fullAddress: place.formatted_address,
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
        raw: place,
      });
    });

    return () => {
      window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
    };
  }, [isScriptLoaded, radius]);

  const setupOptions = (radius) => {
    const { center, miles } = radius;
    const offset = (miles * 1.609344) / 100;
    return {
      bounds: {
        north: center.lat + offset,
        south: center.lat - offset,
        east: center.lng + offset,
        west: center.lng - offset,
      },
      strictBounds: true,
    };
  };

  return (
    <input
      type="text"
      ref={inputRef}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
    />
  );
};


export default GooglePlaceAutocomplete;
