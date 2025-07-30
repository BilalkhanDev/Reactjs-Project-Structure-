import { useEffect, useState } from "react";
import { useParams} from "react-router-dom";
import { DescriptionList, DescriptionTerm, DescriptionDetails } from "components/description-list";
import { StatusBadge } from "components/badges/StatusBadge";
import { Subheading } from "components/heading";
import fleetService from "../service/fleet.service";
import { SkeletonGrid } from "../../../theme/components/skeltons/cardSkelton";
import { bodyTypes, capacityOptions, fuelTypes } from "../../../constant";

const OverviewDetails = () => {
  const { fleetId } = useParams();
  const [basicDetails, setBasicDetails] = useState({});
  const [driver, setDriver] = useState({});
  const [owner, setOwner] = useState({});
  const [fundingSourcesList, setFundingSourcesList] = useState([]);
  const [losList, setLosList] = useState([]);
  const [serviceAreaList, setserviceAreaList] = useState([]);
  const [spacetypeList, setspacetypeList] = useState([]);
  const [equipmentsList, setEquipmentsList] = useState([]);

  const [loading, setLoading] = useState(true);

 async function fetchAllFleetData(fleetId) {
    try {
      const overview = await fleetService.getFleetsOverview(fleetId);
      const fundingSources = await fleetService.getFundingSourec();
      const los = await fleetService.getLos();
      const serviceAreas = await fleetService.getServiceArea();
      const spaceTypes = await fleetService.getSpaceTypes();
      const equipments = await fleetService.getEquipments();

      return {
        overview,
        fundingSources,
        los,
        serviceAreas,
        spaceTypes,
        equipments,
      };
    } catch (error) {
      console.error("Error fetching fleet data sequentially:", error);
      return null;
    }
  }

  useEffect(() => {
    async function fetchData() {
      if (!fleetId) {
        console.error("Fleet ID not found in route params");
        return;
      }
      setLoading(true); 

      const data = await fetchAllFleetData(fleetId);
      if (!data) {
        setLoading(false); // Even if failed, stop loading
        return;
      }

      setBasicDetails(data.overview || {});
      setDriver(data.overview || {});
      setOwner(data.overview?.owner || {});
      setFundingSourcesList(data.fundingSources || []);
      setLosList(data.los || []);
      setserviceAreaList(data.serviceAreas || []);
      setspacetypeList(data.spaceTypes || []);
      setEquipmentsList(data.equipments || []);
      setLoading(false);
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

  function getEquimentsByIds(ids) {
    if (!ids) return "-";
    const idArray = Array.isArray(ids) ? ids : [ids];
    const equipments = idArray.map((id) => {
      const match = equipmentsList.find((item) => item._id === id);
      return match?.title;
    });
    return equipments
  }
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
     <>
    {loading ? (
      <SkeletonGrid rows={1} colsPerRow={2} />
    ) : (
    <div className="flex flex-col lg:flex-row gap-8 mt-6">

      {/* Left Section – Fleet Basic Details */}
      <div className="bg-white rounded-lg shadow p-6 w-full lg:w-2/3">
        <Subheading>Fleet Basic Details</Subheading>
        <DescriptionList className="mt-4">
          <DescriptionTerm>ID</DescriptionTerm>
          <DescriptionDetails>{basicDetails._id || "-"}</DescriptionDetails>

          <DescriptionTerm>Reg No.</DescriptionTerm>
          <DescriptionDetails>{basicDetails.setiDecall || "-"}</DescriptionDetails>

          <DescriptionTerm>Status</DescriptionTerm>
          <DescriptionDetails>
            <StatusBadge action={basicDetails.status || "-"} />
          </DescriptionDetails>

          <DescriptionTerm>ServiceAreas</DescriptionTerm>
          <DescriptionDetails className="flex flex-wrap gap-2">
            {getServiceAreaNamesByIds(basicDetails?.serviceAreas || []).map((name, index) => (
              <span 
                key={index} 
                className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full"
              >
                {name}
              </span>
            ))}
          </DescriptionDetails>

          <DescriptionTerm>Level of Service</DescriptionTerm>
          <DescriptionDetails>{getLosNamesByIds(basicDetails?.los)}</DescriptionDetails>

          <DescriptionTerm>SpaceType</DescriptionTerm>
          <DescriptionDetails>{getSpaceTypesNamesByIds(basicDetails?.spaceType)}</DescriptionDetails>

          <DescriptionTerm>Body Type</DescriptionTerm>
          <DescriptionDetails>{bodyTypes.find(ft => ft.value == basicDetails?.bodyType)?.label || "-"}</DescriptionDetails>

          <DescriptionTerm>Equipments</DescriptionTerm>
          <DescriptionDetails>{getEquimentsByIds(basicDetails.equipments)}</DescriptionDetails>

          <DescriptionTerm>Capacity</DescriptionTerm>
          <DescriptionDetails>{capacityOptions.find(ft => ft.value == basicDetails?.capacity)?.label || "-"}</DescriptionDetails>

          <DescriptionTerm>Funding Sources</DescriptionTerm>
          <DescriptionDetails className="flex flex-wrap gap-2">
            {getFundingSourceNamesByIds(basicDetails?.fundingSources || []).map((name, index) => (
              <span 
                key={index} 
                className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full"
              >
                {name}
              </span>
            ))}
          </DescriptionDetails>

          <DescriptionTerm>VIN</DescriptionTerm>
          <DescriptionDetails>{basicDetails.vin || "-"}</DescriptionDetails>

          <DescriptionTerm>License Plate</DescriptionTerm>
          <DescriptionDetails>{basicDetails.driverCarNumber || "-"}</DescriptionDetails>

          <DescriptionTerm>Current Meter</DescriptionTerm>
          <DescriptionDetails>{basicDetails.realOdometer || "-"}</DescriptionDetails>

          <DescriptionTerm>Year</DescriptionTerm>
          <DescriptionDetails>{basicDetails.driverCarYear || "-"}</DescriptionDetails>

          <DescriptionTerm>Make & Model</DescriptionTerm>
          <DescriptionDetails>{basicDetails.driverCarModel || "-"}</DescriptionDetails>

          <DescriptionTerm>Color</DescriptionTerm>
          <DescriptionDetails>{basicDetails.driverCarColor || "-"}</DescriptionDetails>

          <DescriptionTerm>Fuel Type</DescriptionTerm>
          <DescriptionDetails>{fuelTypes.find(ft => ft.value == basicDetails?.fuelType)?.label || "-"}</DescriptionDetails>

          <DescriptionTerm>Gas Card Number</DescriptionTerm>
          <DescriptionDetails>{basicDetails.gasCardNumber || "-"}</DescriptionDetails>

          <DescriptionTerm>Limitation</DescriptionTerm>
          <DescriptionDetails>{basicDetails.limitation || "-"}</DescriptionDetails>

          <DescriptionTerm>Notes</DescriptionTerm>
          <DescriptionDetails>{basicDetails.notes || "-"}</DescriptionDetails>

          <DescriptionTerm>Company</DescriptionTerm>
          <DescriptionDetails>{basicDetails.company || "-"}</DescriptionDetails>

          <DescriptionTerm>Source</DescriptionTerm>
          <DescriptionDetails>{basicDetails.source || "-"}</DescriptionDetails>

          <DescriptionTerm>CreatedAt</DescriptionTerm>
          <DescriptionDetails>{basicDetails.createdAt || "-"}</DescriptionDetails>

          <DescriptionTerm>UpdatedAt</DescriptionTerm>
          <DescriptionDetails>{basicDetails.updatedAt || "-"}</DescriptionDetails>
        </DescriptionList>
      </div>

      {/* Right Section – Driver and Owner Info */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        {/* Driver Info Box */}
        {/* <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">Vehicle Info</Subheading>
          <DescriptionList>
            <DescriptionTerm>Color</DescriptionTerm>
            <DescriptionDetails>{driver?.driverCarColor || "-"}</DescriptionDetails>

            <DescriptionTerm>Model</DescriptionTerm>
            <DescriptionDetails>{driver?.driverCarModel || "-"}</DescriptionDetails>

            <DescriptionTerm>Number</DescriptionTerm>
            <DescriptionDetails>{driver?.driverCarNumber || "-"}</DescriptionDetails>

            <DescriptionTerm>Year</DescriptionTerm>
            <DescriptionDetails>{driver?.driverCarYear || "-"}</DescriptionDetails>
          </DescriptionList>
        </div> */}

        {/* Stats Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard label="Open Issues" value="24" sub="17 Overdue" color="orange" />
        <StatCard label="Service Reminders" value="0" sub="0 Due Soon" color="blue" />
        <StatCard label="Contact Renewal Reminders" value="0" sub="0 Due Soon" color="blue" />
        <StatCard label="Time to Resolve" value="4.8d" sub="Avg. this month" color="yellow" />
      </div>

        {/* Owner Info Box */}
        <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">Owner Information</Subheading>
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
   )}
  </>
);
}
export default OverviewDetails;

function StatCard({ label, value, sub, color = "gray" }) {
  const colorMap = {
    orange: "text-orange-600",
    blue: "text-blue-600",
    green: "text-green-600",
    red: "text-red-600",
    yellow: "text-yellow-600",
    gray: "text-gray-600",
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between h-full">
      <div className="text-sm text-zinc-500 mb-1">{label}</div>
      <div className="text-2xl font-bold text-zinc-800">{value}</div>
      <div className={`text-sm mt-1 ${colorMap[color]}`}>{sub}</div>
    </div>
  );
}