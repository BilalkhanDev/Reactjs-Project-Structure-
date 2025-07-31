import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import fleetService from "../service/fleet.service";
import { SkeletonGrid } from "../../../theme/components/skeltons/cardSkelton";
import { useRef } from "react";


const SpecificationDetails = () => {
  const fetchDetails = useRef(false);
  const { fleetId } = useParams();
  const navigate = useNavigate();
  const [basicDetails, setBasicDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const [specification, setSpecification] = useState({
  engine: {},
  transmission: {},
  weight: {},
  wheel: {},
  fuel: {},
  wheelAndTire: {},
  performance: {}
});
  async function fetchData() {
    setLoading(true)
    try {

      const overviewResponse = await fleetService.getFleetsOverview(fleetId);
      const specificationResponse = await fleetService.getFleetsSpecifications(fleetId);

      setBasicDetails(overviewResponse || {});
      // Merge default keys with fetched data to prevent undefined
      setSpecification({
        engine: specificationResponse?.engine || {},
        transmission: specificationResponse?.transmission || {},
        weight: specificationResponse?.weight || {},
        wheel: specificationResponse?.wheel || {},
        fuel: specificationResponse?.fuel || {},
        wheelAndTire: specificationResponse?.wheelAndTire || {},
        performance: specificationResponse?.performance || {},
      });
      setLoading(false)

    } catch (error) {
      console.error("Failed to fetch specifications", error);
      setLoading(false)

    }

  }
  useEffect(() => {
    if (fetchDetails.current) return;
    fetchDetails.current = true;
    fetchData();
  }, [fleetId]);

  const { dimensions = {} } = basicDetails || {};

   const onEditFuel = (fuelData) => {
    navigate(`/fleets/${fleetId}/edit`, {
      state: {
        tabIndex: 4,
        fuelData,
      },
    });
  };

  const onEditWeight = (weightData) => {
    navigate(`/fleets/${fleetId}/edit`, {
      state: {
        tabIndex: 5,
        weightData,
      },
    });
  };

  const onEditEngine = (engineData) => {
    navigate(`/fleets/${fleetId}/edit`, {
      state: {
        tabIndex: 3,
        engineData,
      },
    });
  };

  const onEditTransmission = (transmissionData) => {
    navigate(`/fleets/${fleetId}/edit`, {
      state: {
        tabIndex: 2,
        transmissionData,
      },
    });
  };

  const onEditWheelAndTire = (wheelAndTireData) => {
    navigate(`/fleets/${fleetId}/edit`, {
      state: {
        tabIndex: 1,
        wheelAndTireData,
      },
    });
  };

  const onEditPerformance = (performanceData) => {
    navigate(`/fleets/${fleetId}/edit`, {
      state: {
        tabIndex: 6,
        performanceData,
      },
    });
  };


  return (
     <>
    {loading ? (
      <SkeletonGrid rows={2} colsPerRow={3} />
    ) : (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Dimensions */}
        {/* <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Dimensions</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Length</span><span>{specification.dimensions.length || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Width</span><span>{specification.dimensions.width || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Height</span><span>{specification.dimensions.height || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Ramp Width</span><span>{specification.dimensions.rampWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Ground Clearance</span><span>{specification.dimensions.groundClearance || "-"}</span></div>
          </div>
        </div> */}

        {/* Engine */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Engine</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditEngine("engine")}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Engine Summary</span><span>{specification?.engine?.engineSummary || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Brand</span><span>{specification?.engine?.engineBrand || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Aspiration</span><span>{specification?.engine?.aspiration || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Block Type</span><span>{specification?.engine?.blockType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Bore</span><span>{specification?.engine?.bore || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Compression</span><span>{specification?.engine?.compression || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Cylinders</span><span>{specification?.engine?.cylinders || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Displacement</span><span>{specification?.engine?.displacement || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Induction</span><span>{specification?.engine?.fuelInduction || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max HP</span><span>{specification?.engine?.maxHP || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max Torque</span><span>{specification?.engine?.maxTorque || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Redline RPM</span><span>{specification?.engine?.redlineRPM || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Stroke</span><span>{specification?.engine?.stroke || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Valves</span><span>{specification?.engine?.valves || "-"} </span></div>
          </div>
        </div>

        {/* Weight */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-md mb-4">Weight</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditWeight("weight")}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Curb Weight</span><span>{specification?.weight?.curbWeight || "-"} kg</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Gross Rating</span><span>{specification?.weight?.grossRating || "-"} kg</span></div>
          </div>
        </div>

        {/* Fuel (Static for now) */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-md">Fuel</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditFuel("fuel")}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Quality</span><span>{specification?.fuel?.quality || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Primary Tank Capacity</span><span>{specification?.fuel?.primary_tank_capacity || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Secondary Tank Capacity</span><span>{specification?.fuel?.secondary_tank_capacity || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Epa City</span><span>{specification?.fuel?.fuelEconomy?.epa_city || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Epa Highway</span><span>{specification?.fuel?.fuelEconomy?.epa_highway || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Epa Combined</span><span>{specification?.fuel?.fuelEconomy?.epa_combined || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Oil Capacity</span><span>{specification?.fuel?.oilCapacity || "-"}</span></div>
          </div>
        </div>

        {/* Wheels */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Wheels & Tires</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditWheelAndTire("wheel")}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Drive Type</span><span>{specification?.wheel.driveType === 1 ? "AWD" : "FWD"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Front Track Width</span><span>{specification?.wheel?.frontTrackWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Track Width</span><span>{specification?.wheel?.rearTrackWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Wheelbase</span><span>{specification?.wheel?.wheelbase || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Front Tire</span><span>{specification?.wheel?.frontTireType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Tire</span><span>{specification?.wheel?.rearTireType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Axle</span><span>{specification?.wheel?.rearAxle || "-"}</span></div>
          </div>
        </div>

        {/* Transmission */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Transmission</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditTransmission("transmission")}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Summary</span><span>{specification?.transmission?.transmissionSummary || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Brand</span><span>{specification?.transmission?.transmissionBrand || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Type</span><span>{specification?.transmission?.transmissionType === 0 ? "Automatic" : "Manual"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Gears</span><span>{specification?.transmission?.transmissionGears || "-"}</span></div>
          </div>
        </div>

        {/* Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Performance</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditPerformance("performance")}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Towing Capacity</span><span>{specification?.performance?.towingCapacity || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max Payload</span><span>{specification?.performance?.maxPayload || "-"}</span></div>
          </div>
        </div>
      </div>
    </div>
   )}
  </>
);
};

export default SpecificationDetails;
