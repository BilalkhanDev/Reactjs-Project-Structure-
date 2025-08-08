import { useEffect, useState } from "react";
import { useParams} from "react-router-dom";
import { DescriptionList, DescriptionTerm, DescriptionDetails } from "components/description-list";
import { StatusBadge } from "components/badges/StatusBadge";
import { Subheading } from "components/heading";
import fleetService from "../service/fleet.service";
import { SkeletonGrid } from "../../../theme/components/skeltons/cardSkelton";

const OverviewDetails = () => {
  const { fleetId } = useParams();
  const [basicDetails, setBasicDetails] = useState({});

  const [loading, setLoading] = useState(false);
 async function fetchFleetData() {
  setLoading(true)
    try {
      const response = await fleetService.getFleetById(fleetId);
        setBasicDetails(response|| {});
        setLoading(false)
    } catch (error) {
      console.error("Error fetching fleet data sequentially:", error);
      return null;
       setLoading(false)
    }
  }

  useEffect(() => {
    fetchFleetData()
  }, [fleetId]);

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
              <DescriptionDetails>
                {basicDetails.setiDecall || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Status</DescriptionTerm>
              <DescriptionDetails>
                <StatusBadge action={basicDetails.status || "-"} />
              </DescriptionDetails>

              <DescriptionTerm>ServiceAreas</DescriptionTerm>
              <DescriptionDetails className="flex flex-wrap gap-2">
                {basicDetails?.serviceAreas?.title || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Level of Service</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.los?.title || "-"}
              </DescriptionDetails>

              <DescriptionTerm>SpaceType</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.spaceType?.title || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Body Type</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.bodyType || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Equipments</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.equipments?.title || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Capacity</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.capacity || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Funding Sources</DescriptionTerm>
              <DescriptionDetails className="flex flex-wrap gap-2">
                {basicDetails?.fundingSources?.title || "-"}
              </DescriptionDetails>

              <DescriptionTerm>VIN</DescriptionTerm>
              <DescriptionDetails>{basicDetails.vin || "-"}</DescriptionDetails>

              <DescriptionTerm>Fleet Type</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.type?.name || "-"}
              </DescriptionDetails>
              

              <DescriptionTerm>License Plate</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.driverCarNumber || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Current Meter</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.realOdometer || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Year</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.driverCarYear || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Make & Model</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.driverCarModel || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Color</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.driverCarColor || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Fuel Type</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.fuelType?.name || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Gas Card Number</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.gasCardNumber || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Limitation</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.limitation || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Notes</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.notes || "-"}
              </DescriptionDetails>

              <DescriptionTerm>Company</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.group?.name || "-"}
              </DescriptionDetails>

              <DescriptionTerm>CreatedAt</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.createdAt || "-"}
              </DescriptionDetails>

              <DescriptionTerm>UpdatedAt</DescriptionTerm>
              <DescriptionDetails>
                {basicDetails?.updatedAt || "-"}
              </DescriptionDetails>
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
              <StatCard
                label="Open Issues"
                value="24"
                sub="17 Overdue"
                color="orange"
              />
              <StatCard
                label="Service Reminders"
                value="0"
                sub="0 Due Soon"
                color="blue"
              />
              <StatCard
                label="Contact Renewal Reminders"
                value="0"
                sub="0 Due Soon"
                color="blue"
              />
              <StatCard
                label="Time to Resolve"
                value="4.8d"
                sub="Avg. this month"
                color="yellow"
              />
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