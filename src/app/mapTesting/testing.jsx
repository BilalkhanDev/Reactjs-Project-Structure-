import React from "react";
import { APIProvider } from "@vis.gl/react-google-maps";
import GoogleMapAddressTesting from "./GoogleMapAddressTesting";

const Testing = () => {
  const drivers = [
    { id: 1, name: "Alice", lat: 40.7138, lng: -74.006 },
    { id: 2, name: "Bob", lat: 40.7125, lng: -74.005 },
    { id: 3, name: "Charlie", lat: 40.7140, lng: -74.007 },
    { id: 4, name: "David", lat: 40.7130, lng: -74.004 },
    { id: 5, name: "Eva", lat: 40.7129, lng: -74.0065 },
  ];

  return (
    <APIProvider apiKey={"AIzaSyD2HySFosBG3gNFwJdV2_yftLA5fTrJm5c"}>
      <GoogleMapAddressTesting
        onDone={(data) => console.log("Selected address:", data)}
        initialPosition={{ lat: 40.7128, lng: -74.006 }}
        drivers={drivers}
      />
    </APIProvider>
  );
}

export default Testing;
