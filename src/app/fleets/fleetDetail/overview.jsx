
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "../../../components/description-list";
import { Subheading } from "../../../components/heading";
import FleetService from "../../../services/fleetService";

function Overview() {
  const { fleetId } = useParams();
  const [basicDetails, setBasicDetails] = useState({});
  const [driver, setDriver] = useState({});
  const [owner, setOwner] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        if (!fleetId) {
          console.error("Fleet ID not found in route params");
          return;
        }

        const response = await FleetService.getFleetsOverview(fleetId);
        //  console.log("Full Fleet Overview API response:", response);
        setBasicDetails(response || {});
        setDriver(response || {});
        setOwner(response?.owner || {});
      } catch (error) {
        console.error("Failed to fetch overview data", error);
      }
    }

    fetchData();
  }, [fleetId]);
  // console.log("owner",owner)
  console.log("Fleet Overview Response", basicDetails);


  return (
    <div className="flex flex-col lg:flex-row gap-8 mt-6">
      {/* Left Section – Fleet Basic Details */}
      <div className="bg-white rounded-lg shadow p-6 w-full lg:w-2/3">
        <Subheading>Fleet Basic Details</Subheading>
        <DescriptionList className="mt-4">
          <DescriptionTerm>ID</DescriptionTerm>
          <DescriptionDetails>{basicDetails._id || "-"}</DescriptionDetails>

          {/* <DescriptionTerm>Name</DescriptionTerm>
          <DescriptionDetails>
            {basicDetails.driverCarModel || "-"}
          </DescriptionDetails> */}

          <DescriptionTerm>VIN</DescriptionTerm>
          <DescriptionDetails>{basicDetails.vin || "-"}</DescriptionDetails>

          <DescriptionTerm>Status</DescriptionTerm>
          <DescriptionDetails>{basicDetails.status || "-"}</DescriptionDetails>

          <DescriptionTerm>Company</DescriptionTerm>
          <DescriptionDetails>{basicDetails.company || "-"}</DescriptionDetails>
          <DescriptionTerm>Funding Sources</DescriptionTerm>
          <DescriptionDetails>{basicDetails.fundingSources || "-"}</DescriptionDetails>
          <DescriptionTerm>Logisticscare</DescriptionTerm>
          <DescriptionDetails>{basicDetails.logisticscare || "-"}</DescriptionDetails>
          <DescriptionTerm>Los</DescriptionTerm>
          <DescriptionDetails>{basicDetails.los || "-"}</DescriptionDetails>
          <DescriptionTerm>ServiceAreas</DescriptionTerm>
          <DescriptionDetails>{basicDetails.serviceAreas || "-"}</DescriptionDetails>
          <DescriptionTerm>SpaceType</DescriptionTerm>
          <DescriptionDetails>{basicDetails.spaceType || "-"}</DescriptionDetails>
           <DescriptionTerm>Source</DescriptionTerm>
          <DescriptionDetails>{basicDetails.source || "-"}</DescriptionDetails>
           <DescriptionTerm>CreatedAt</DescriptionTerm>
          <DescriptionDetails>{basicDetails.createdAt || "-"}</DescriptionDetails>
          <DescriptionTerm>UpdatedAt</DescriptionTerm>
          <DescriptionDetails>{basicDetails.updatedAt || "-"}</DescriptionDetails>
          <DescriptionTerm>lastOdometer</DescriptionTerm>
          <DescriptionDetails>{basicDetails.lastOdometer || "-"}</DescriptionDetails>
          <DescriptionTerm>Equipments</DescriptionTerm>
          <DescriptionDetails>{basicDetails.equipments || "-"}</DescriptionDetails>
        </DescriptionList>
      </div>

      {/* Right Section – Driver and Owner Info */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        {/* Driver Info Box */}
        <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">
            Driver Info
          </Subheading>
          <DescriptionList>
            <DescriptionTerm>Color</DescriptionTerm>
            <DescriptionDetails>
              {driver?.driverCarColor || "-"}
            </DescriptionDetails>

            <DescriptionTerm>Model</DescriptionTerm>
            <DescriptionDetails>
              {driver?.driverCarModel || "-"}
            </DescriptionDetails>
            <DescriptionTerm>Number</DescriptionTerm>
            <DescriptionDetails>
              {driver?.driverCarNumber || "-"}
            </DescriptionDetails>
            <DescriptionTerm>Year</DescriptionTerm>
            <DescriptionDetails>
              {driver?.driverCarYear || "-"}
            </DescriptionDetails>
          </DescriptionList>
        </div>

        {/* Owner Info Box */}
        <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">
            Owner Information
          </Subheading>
          <DescriptionList>
            <DescriptionTerm>Name</DescriptionTerm>
            <DescriptionDetails>{owner?.name || "-"}</DescriptionDetails>

            <DescriptionTerm>Address</DescriptionTerm>
            <DescriptionDetails>{owner?.address || "-"}</DescriptionDetails>

            <DescriptionTerm>Business</DescriptionTerm>
            <DescriptionDetails>{owner?.business || "-"}</DescriptionDetails>

            <DescriptionTerm>License No</DescriptionTerm>
            <DescriptionDetails>{owner?.licenseNo || "-"}</DescriptionDetails>
            <DescriptionTerm>Phone No</DescriptionTerm>
            <DescriptionDetails>{owner?.phone || "-"}</DescriptionDetails>
          </DescriptionList>
        </div>
      </div>
    </div>
  );
}

export default Overview;
