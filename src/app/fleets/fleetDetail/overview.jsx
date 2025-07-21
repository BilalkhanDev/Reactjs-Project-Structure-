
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
  const [fundingSourcesList, setFundingSourcesList] = useState([]);
  const [losList, setLosList] = useState([]);
  const [serviceAreaList, setserviceAreaList] = useState([]);
  const [spacetypeList, setspacetypeList] = useState([]);



 useEffect(() => {
  async function fetchData() {
    try {
      if (!fleetId) {
        console.error("Fleet ID not found in route params");
        return;
      }

      const [overviewResponse, fundingSourcesResponse,losResponse,serviceAreaResponse,spaceTypeResponse] = await Promise.all([
        FleetService.getFleetsOverview(fleetId),
        FleetService.getFundingSourec(),
        FleetService.getLos(),
        FleetService.getServiceArea(),
        FleetService.getSpaceTypes(),
      ]);

      setBasicDetails(overviewResponse || {});
      setDriver(overviewResponse || {});
      setOwner(overviewResponse?.owner || {});
      setFundingSourcesList(fundingSourcesResponse || []);
      setLosList(losResponse || []);
      setserviceAreaList(serviceAreaResponse || []);
      setspacetypeList(spaceTypeResponse || []);
      console.log("Funding Sources List", fundingSourcesResponse);
      console.log("Los List", losResponse);
      console.log("Service Area List", serviceAreaResponse);
      console.log(" space type List",spaceTypeResponse);
    } catch (error) {
      console.error("Failed to fetch overview or funding sources", error);
    }
  }

  fetchData();
}, [fleetId]);

function getFundingSourceNamesByIds(ids) {
  if (!Array.isArray(ids)) return "-";
  const names = ids.map(id => {
    const match = fundingSourcesList.find(item => item._id === id);
    return match?.displayName;
  });
  return names
}
function getLosNamesByIds(ids) {
  if (!ids) return "-";
  const idArray = Array.isArray(ids) ? ids : [ids]; 
  const los = idArray.map((id) => {
    const match = losList.find((item) => item._id === id);
    return match?.title;
  });
  return los
}

function getServiceAreaNamesByIds(ids) {
  if (!Array.isArray(ids)) return "-";
  const names = ids.map((id) => {
    console.log("id", id);
    const match = serviceAreaList.find((item) => item._id === id);
    return match?.name;
  });
  return names;
}

function getSpaceTypesNamesByIds(ids) {
  if (!ids) return "-";
  const idArray = Array.isArray(ids) ? ids : [ids];
  const spaceType = idArray.map((id) => {
    const match = spacetypeList.find((item) => item._id === id);
    return match?.title;
  });
  return spaceType
}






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
          {/* <DescriptionDetails>{basicDetails.fundingSources || "-"}</DescriptionDetails> */}
          <DescriptionDetails>{getFundingSourceNamesByIds(basicDetails.fundingSources)}</DescriptionDetails>
          <DescriptionTerm>Los</DescriptionTerm>
          {/* <DescriptionDetails>{basicDetails.los || "-"}</DescriptionDetails> */}
          <DescriptionDetails>{getLosNamesByIds(basicDetails?.los)}</DescriptionDetails>
          <DescriptionTerm>ServiceAreas</DescriptionTerm>
          <DescriptionDetails>{getServiceAreaNamesByIds(basicDetails?.serviceAreas)}</DescriptionDetails>
          <DescriptionTerm>SpaceType</DescriptionTerm>
          <DescriptionDetails>{getSpaceTypesNamesByIds(basicDetails?.spaceType)}</DescriptionDetails>
           <DescriptionTerm>Source</DescriptionTerm>
          <DescriptionDetails>{basicDetails.source || "-"}</DescriptionDetails>
           <DescriptionTerm>CreatedAt</DescriptionTerm>
          <DescriptionDetails>{basicDetails.createdAt || "-"}</DescriptionDetails>
          <DescriptionTerm>UpdatedAt</DescriptionTerm>
          <DescriptionDetails>{basicDetails.updatedAt || "-"}</DescriptionDetails>
          {/* <DescriptionTerm>lastOdometer</DescriptionTerm>
          <DescriptionDetails>{basicDetails.lastOdometer || "-"}</DescriptionDetails> */}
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
