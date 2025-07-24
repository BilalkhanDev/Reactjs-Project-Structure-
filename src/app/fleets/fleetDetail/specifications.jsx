import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FleetService from "../../../services/fleetService";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";


const Specifications = () => {
  const { fleetId } = useParams();
  const navigate = useNavigate();
  const [basicDetails, setBasicDetails] = useState({});
  const [specification, setSpecification] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        if (!fleetId) return;

        const overviewResponse = await FleetService.getFleetsOverview(fleetId);
        const specificationResponse = await FleetService.getFleetsSpecifications(fleetId);

        setBasicDetails(overviewResponse || {});
        setSpecification(specificationResponse || {});
      } catch (error) {
        console.error("Failed to fetch specifications", error);
      }
    }

    fetchData();
  }, [fleetId]);

  const { engine = {}, transmission = {}, weight = {}, wheel = {}, fuel = {}, wheelAndTire = {} } = specification || {};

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



  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Dimensions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md mb-4">Dimensions</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Length</span><span>{dimensions.length || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Width</span><span>{dimensions.width || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Height</span><span>{dimensions.height || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Ramp Width</span><span>{dimensions.rampWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Ground Clearance</span><span>{dimensions.groundClearance || "-"}</span></div>
          </div>
        </div>

        {/* Engine */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Engine</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditEngine(engine)}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Engine Summary</span><span>{engine.engineSummary || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Brand</span><span>{engine.engineBrand || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Aspiration</span><span>{engine.aspiration || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Block Type</span><span>{engine.blockType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Bore</span><span>{engine.bore || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Compression</span><span>{engine.compression || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Cylinders</span><span>{engine.cylinders || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Displacement</span><span>{engine.displacement || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Induction</span><span>{engine.fuelInduction || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max HP</span><span>{engine.maxHP || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Max Torque</span><span>{engine.maxTorque || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Redline RPM</span><span>{engine.redlineRPM || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Stroke</span><span>{engine.stroke || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Valves</span><span>{engine.valves || "-"} </span></div>
          </div>
        </div>

        {/* Weight */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-md mb-4">Weight</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditWeight(weight)}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Curb Weight</span><span>{weight.curbWeight || "-"} kg</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Gross Rating</span><span>{weight.grossRating || "-"} kg</span></div>
          </div>
        </div>

        {/* Fuel (Static for now) */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-md">Fuel</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditFuel(fuel)}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Type</span><span>Petrol</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Tank</span><span>45 L</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Mileage</span><span>15 km/l</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">CO2 Emission</span><span>120 g/km</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Fuel Grade</span><span>Regular</span></div>
          </div>
        </div>

        {/* Wheels */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Wheels & Tires</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditWheelAndTire(wheelAndTire)}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Drive Type</span><span>{wheel.driveType === 1 ? "AWD" : "FWD"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Front Track Width</span><span>{wheel.frontTrackWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Track Width</span><span>{wheel.rearTrackWidth || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Wheelbase</span><span>{wheel.wheelbase || "-"} </span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Front Tire</span><span>{wheel.frontTireType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Tire</span><span>{wheel.rearTireType || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Rear Axle</span><span>{wheel.rearAxle || "-"}</span></div>
          </div>
        </div>

        {/* Transmission */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
          <h3 className="text-md mb-4">Transmission</h3>
            <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditTransmission(transmission)}
          />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Summary</span><span>{transmission.transmissionSummary || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Brand</span><span>{transmission.transmissionBrand || "-"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Type</span><span>{transmission.transmissionType === 0 ? "Automatic" : "Manual"}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Gears</span><span>{transmission.transmissionGears || "-"}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Specifications;
