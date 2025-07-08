import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "../../../components/description-list";

const Specifications = ({ specification, basicDetails }) => {
  const { engine, transmission, weight, wheel } = specification || {};
  const { dimensions } = basicDetails || {};
 console.log("basicDetails",basicDetails)
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* Dimensions from basicDetails */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4 ">Dimensions</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Length</span><span>{dimensions?.length || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Width</span><span>{dimensions?.width || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Height</span><span>{dimensions?.height || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Ramp Width</span><span>{dimensions?.rampWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Ground Clearance</span><span>{dimensions?.groundClearance || "-"}</span></div>
          </div>
        </div>

        {/* Engine */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Engine</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Engine Summary</span><span>{engine?.engineSummary || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Brand</span><span>{engine?.engineBrand || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Displacement</span><span>{engine?.displacement || "-"} L</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max HP</span><span>{engine?.maxHP || "-"} HP</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max Torque</span><span>{engine?.maxTorque || "-"} Nm</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Cylinders</span><span>{engine?.cylinders || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Compression</span><span>{engine?.compression || "-"}</span></div>
          </div>
        </div>

        {/* Weight */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Weight</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Curb Weight</span><span>{weight?.curbWeight || "-"} kg</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Gross Rating</span><span>{weight?.grossRating || "-"} kg</span></div>
          </div>
        </div>

        {/* Fuel (hardcoded) */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Fuel</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Type</span><span>Petrol</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Tank</span><span>45 L</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Mileage</span><span>15 km/l</span></div>
            <div className="flex justify-between"><span className="text-zinc-500"> CO2 Emission</span><span>120 g/km</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Grade</span><span>Regular</span></div>
          </div>
        </div>

        {/* Wheels */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Wheels & Tires</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Drive Type</span><span>{wheel?.driveType === 1 ? "AWD" : "FWD"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Front Track Width</span><span>{wheel?.frontTrackWidth || "-"} in</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Track Width</span><span>{wheel?.rearTrackWidth || "-"} in</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Wheelbase</span><span>{wheel?.wheelbase || "-"} in</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Front Tire</span><span>{wheel?.frontTireType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Tire</span><span>{wheel?.rearTireType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Axle</span><span>{wheel?.rearAxle || "-"}</span></div>
          </div>
        </div>

        {/* Transmission */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Transmission</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Brand</span><span>{transmission?.transmissionBrand || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Type</span><span>{transmission?.transmissionType === 0 ? "Automatic" : "Manual"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Gears</span><span>{transmission?.transmissionGears || "-"}</span></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Specifications;
