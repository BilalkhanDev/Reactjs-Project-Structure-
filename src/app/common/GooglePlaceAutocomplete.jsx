import { useEffect, useRef } from 'react';
import useGoogleMapsScript from './useGoogleMapsScript'


const GooglePlaceAutocomplete = ({ apiKey, radius, onPlaceSelect, placeholder = "Enter address", className = "" }) => {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const isScriptLoaded = useGoogleMapsScript(apiKey);

  useEffect(() => {
    if (isScriptLoaded && inputRef.current) {
      const options = radius ? setupOptions(radius) : {};
      autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, options);

      autocompleteRef.current.addListener('place_changed', () => {
        const place = autocompleteRef.current.getPlace();
        console.log("on select address",place)
        if (onPlaceSelect) {
          onPlaceSelect(place);
        }
      });
    }
  }, [isScriptLoaded, radius, onPlaceSelect]);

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
      placeholder={placeholder}
      className={className}
    />
  );
};

export default GooglePlaceAutocomplete;

