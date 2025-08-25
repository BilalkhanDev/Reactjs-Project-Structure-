import React, { useState, useEffect } from "react";
import {
  Map,
  Marker,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { Button } from "components/button";
import { Input }  from "../../theme/components/input";

const GoogleMapDirectionService = ({ onDone }) => {
  const [origin, setOrigin] = useState({ lat: 40.7128, lng: -74.006 });
  const [destination, setDestination] = useState({
    lat: 40.73061,
    lng: -73.935242,
  });

  const [pickupAddress, setPickupAddress] = useState("");
  const [dropAddress, setDropAddress] = useState("");

  const [directionsRenderer, setDirectionsRenderer] = useState(null);
  const [geocoder, setGeocoder] = useState(null);

  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const placesLib = useMapsLibrary("places");

  // Init DirectionsRenderer
  useEffect(() => {
    if (!routesLib || !map) return;
    if (!directionsRenderer) {
      const renderer = new window.google.maps.DirectionsRenderer({
        suppressMarkers: true,
      });
      renderer.setMap(map);
      setDirectionsRenderer(renderer);
    }
  }, [routesLib, map, directionsRenderer]);

  // Init Geocoder
  useEffect(() => {
    if (!placesLib) return;
    if (!geocoder) {
      setGeocoder(new window.google.maps.Geocoder());
    }
  }, [placesLib, geocoder]);

  // Reverse geocode
  const getAddressFromLatLng = (lat, lng) => {
    return new Promise((resolve, reject) => {
      if (!geocoder) return reject("Geocoder not ready");

      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results[0]) {
          resolve(results[0].formatted_address);
        } else {
          reject(status);
        }
      });
    });
  };

  // Draw route
  const updateRoute = async (start, end) => {
    if (!routesLib || !directionsRenderer) return;
    const service = new window.google.maps.DirectionsService();

    service.route(
      {
        origin: start,
        destination: end,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK") {
          directionsRenderer.setDirections(result);
        }
      }
    );
  };

  // On load + whenever origin/destination change
  useEffect(() => {
    if (!geocoder) return;

    // Pickup address
    if (origin.lat && origin.lng) {
      getAddressFromLatLng(origin.lat, origin.lng)
        .then(setPickupAddress)
        .catch(console.error);
    }

    // Destination address
    if (destination.lat && destination.lng) {
      getAddressFromLatLng(destination.lat, destination.lng)
        .then(setDropAddress)
        .catch(console.error);
    }

    // Draw route line
    updateRoute(origin, destination);
  }, [origin, destination, geocoder]);

  // Done button
  const handleDone = () => {
    onDone?.({
      pickupAddress,
      dropAddress,
      origin,
      destination,
    });
  };

  return (
    <div>
      {/* Pickup & Dropoff fields */}
     <div className="flex gap-4 mb-3">
  {/* Pickup */}
  <div className="flex flex-col flex-1">
    <label className="text-sm font-medium mb-1">Pickup</label>
    <Input value={pickupAddress} placeholder="Pickup address" readOnly />
  </div>

  {/* Destination */}
  <div className="flex flex-col flex-1">
    <label className="text-sm font-medium mb-1">Destination</label>
    <Input value={dropAddress} placeholder="Dropoff address" readOnly />
  </div>

  {/* Button */}
  <div className="flex items-end">
    <Button type="button" onClick={handleDone}>
      Done
    </Button>
  </div>
</div>


      {/* Map */}
      <Map
        style={{ width: "100%", height: "400px" }}
        defaultCenter={origin}
        defaultZoom={14}
        gestureHandling="greedy"
        zoomControl={true}
      >
        {/* Pickup Marker (Green) */}
        <Marker
          position={origin}
          draggable
          icon={{
            url: "http://maps.google.com/mapfiles/ms/icons/green-dot.png",
          }}
          onDragEnd={(e) =>
            setOrigin({ lat: e.latLng.lat(), lng: e.latLng.lng() })
          }
        />

        {/* Destination Marker (Red) */}
        <Marker
          position={destination}
          draggable
          icon={{
            url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
          }}
          onDragEnd={(e) =>
            setDestination({ lat: e.latLng.lat(), lng: e.latLng.lng() })
          }
        />
      </Map>
    </div>
  );
};

export default GoogleMapDirectionService;
