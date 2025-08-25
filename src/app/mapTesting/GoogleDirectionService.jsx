import React from "react";
import { APIProvider } from "@vis.gl/react-google-maps";
import GoogleMapDirectionService from "./GoogleMapDirectionService";

const GoogleDirectionService = () => {
  return (
    <APIProvider apiKey={"AIzaSyD2HySFosBG3gNFwJdV2_yftLA5fTrJm5c"}>
      <GoogleMapDirectionService
        onDone={(data) => console.log("Selected address:", data)}
      />
    </APIProvider>
  );
}

export default GoogleDirectionService;