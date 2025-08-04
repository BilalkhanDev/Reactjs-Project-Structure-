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
    performance: {},
    dimension: {},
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
        dimension: specificationResponse?.dimension || {},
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

  const onEditDimension = (performanceData) => {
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
          
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div class="flex flex-col gap-6">
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Engine</div>
                  <div>
                    <PencilSquareIcon className="size-4 text-primary cursor-pointer" onClick={() => onEditEngine("engine")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Engine Summary</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.engineSummary || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Brand</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.brand || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Aspiration</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.aspiration || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Block Type</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.blockType || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Bore</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.bore || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Compression</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.compression || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Cylinders</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.cylinders || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Displacement</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.displacement || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Fuel Induction</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.fuelInduction || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Max HP</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.maxHP || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Max Torque</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.maxTorque || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Redline RPM</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.redlineRPM || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Stroke</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.stroke || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Valves</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.engine?.valves || "-"}</div>
                  </div>
                </div>
              </div>
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Performance</div>
                  <div>
                    <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditPerformance("performance")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Towing Capacity</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.performance?.towingCapacity || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Max Payload</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.performance?.maxPayload || "-"}</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex flex-col gap-6">
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Fuel</div>
                  <div>
                    <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditFuel("fuel")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Fuel Quality</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.quality || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Primary Tank</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.primary_tank_capacity || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Secondary Tank Capacity</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.secondary_tank_capacity || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Epa City</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.fuelEconomy?.epa_city || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Epa Highway</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.fuelEconomy?.epa_highway || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Epa Combined</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.fuelEconomy?.epa_combined || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Oil Capacity</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.fuel?.oilCapacity || "-"}</div>
                  </div>
                </div>
              </div>
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Wheels & Tires</div>
                  <div>
                    <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditWheelAndTire("wheel")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Drive Type</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel.driveType === 1 ? "AWD" : "FWD"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Front Track Width</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel?.frontTrackWidth || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Rear Track Width</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel?.rearTrackWidth || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Wheelbase</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel?.wheelbase || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Front Tire</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel?.frontTireType || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Rear Tire</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel?.rearTireType || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Rear Axle</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.wheel?.rearAxle || "-"}</div>
                  </div>
            {/* <div className="bg-white rounded-lg shadow p-6">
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
            </div> */}
                </div>
              </div>
            </div>
            <div class="flex flex-col gap-6">
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Weight</div>
                  <div>
                    <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditWeight("weight")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Curb Weight</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.weight?.curbWeight || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Gross Rating</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.weight?.grossRating || "-"}</div>
                  </div>
                </div>
              </div>
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Transmission</div>
                  <div>
                    <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditTransmission("transmission")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Summary</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.transmission?.transmissionSummary || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Brand</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.transmission?.transmissionBrand || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Type</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.transmission?.transmissionType || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Gears</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.transmission?.transmissionGears || "-"}</div>
                  </div>
                </div>
              </div>
              <div class="overflow-hidden rounded-lg border-2 border-primary/10">
                <div class="flex items-center justify-between bg-primary/10 px-4 py-2">
                  <div class="text-sm font-medium">Dimension</div>
                  <div>
                    <PencilSquareIcon className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => onEditDimension("dimension")}/>
                  </div>
                </div>
                <div class="flex flex-col divide-y divide-primary/10">
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Width</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.width || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Height</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.height || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Length</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.length || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Interior Volume</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.interior_vol || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Passenger Volume</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.passenger_vol || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Cargo Volume</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.cargo_vol || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Ground Clearance</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.groundClearance || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Bed Length</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.bedLength || "-"}</div>
                  </div>
                  <div class="flex justify-between px-4 py-2">
                    <div class="text-xs leading-tight font-medium text-zinc-950">Ramp Width</div>
                    <div class="text-xs leading-tight text-zinc-500">{specification?.dimension?.rampWidth || "-"}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SpecificationDetails;
