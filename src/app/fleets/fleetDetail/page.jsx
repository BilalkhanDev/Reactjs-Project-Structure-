import { Tab ,TabGroup,TabList,TabPanels,TabPanel} from "@headlessui/react";
import Overview from "./overview";
import Specifications from "./specifications";
import Inspection from "./inspections";
import ServiceHistory from "./serviceHistory";
import { StatusBadge } from "../../common/extras";


export default function FleetDetails() {
  const allDetails = {
    fleetId: "66ba2c3f34ec68dde0c50805",
    basicDetails: {
      _id: "66ba2c3f34ec68dde0c50805",
      capacity: 2,
      realOdometer: 222222,
      lastOdometer: 222222,
      projectedOdometer: 0,
      vin: "4HGBH41JXMN40914",
      driverCarColor: "White",
      driverCarModel: "Toyota Highlander",
      driverCarYear: "2020",
      driverCarNumber: "6ZDCW324",
      qrImageURL:
        "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/66ba2c3f34ec68dde0c50805.png",
      vehicleTrackingNumber: "FQYKBF",
      status: "active",
      owner: {
        name: "",
        address: "",
        phone: "",
        business: "",
        licenseNo: "",
        latitude: null,
        longitude: null,
      },
      source: "panel",
      losDetails: {
        title: "Ambulatory",
        profileImageURL:
          "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473985034-3774270.png",
      },
      spaceTypeDetails: {
        title: "Ambulatory",
      },
      bodyType: "fullcut",
      fuelType: "petrol",
      gasCardNumber: "",
      limitation: "",
      notes: "",
      dimensions: {
        width: "10",
        height: "20",
        length: "30",
        groundClearance: "abc",
        bedLength: "30",
        rampWidth: "90",
      },
      equipments: ["66ba2b9334ec68dde0c504f4"],
      fundingSources: [
        "66ba1fbf0dbc459841acbe45",
        "6729e9427781d405bf149e72",
        "676d2ace85557213f25f31f3",
        "67b738f2140023fef32178ad",
        "67efc9daffed8a72a9deb8cd",
        "68370a609dec398d11679ef5",
      ],
      capacities: [
        {
          capacity: 1,
          spaceType: "66ba20730dbc459841acbfa1",
          _id: "683da408335362928f5e3d4f",
        },
        {
          capacity: 1,
          spaceType: "66ba20910dbc459841acbfd7",
          _id: "683da408335362928f5e3d50",
        },
        {
          capacity: 1,
          spaceType: "66ba20af0dbc459841acbff2",
          _id: "683da408335362928f5e3d51",
        },
        {
          isDefault: true,
          capacity: 2,
          spaceType: "66ba20910dbc459841acbfd7",
          _id: "683da408335362928f5e3d52",
        },
      ],
      company: "66ba1f020dbc459841acbd74",
      createdAt: "2024-08-12T15:37:35.295Z",
      updatedAt: "2025-06-02T13:15:52.627Z",
      __v: 4,
      driver: {
        _id: "66c8aacd3ca9406b09a44982",
        profileImageURL:
          "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731596294573-DESIGN~4.JPG",
        displayName: "Celeste Areolla",
      },
    },
    specification: {
      _id: "684c1f1716b1e783e35989dd",
      fleetId: "66ba2c3f34ec68dde0c50805",
      engine: {
        engineSummary: "V8 Diesel",
        engineBrand: "Cummins",
        aspiration: 1,
        blockType: 0,
        bore: 4.5,
        camType: 1,
        compression: 10.5,
        cylinders: 8,
        displacement: 6.7,
        fuelInduction: 2,
        maxHP: 400,
        maxTorque: 950,
        redlineRPM: 4000,
        stroke: 4.2,
        valves: 32,
      },
      wheel: {
        driveType: 1,
        brakeSystem: 0,
        frontTrackWidth: 65,
        rearTrackWidth: 66,
        wheelbase: 120,
        frontWheelDiameter: "18 in",
        rearWheelDiameter: "18 in",
        rearAxle: "Dana 60",
        frontTireType: "All Terrain",
        frontTirePSI: 35,
        rearTireType: "All Terrain",
        rearTirePSI: 35,
      },
      transmission: {
        transmissionSummary: "6-speed automatic",
        transmissionBrand: "Allison",
        transmissionType: 0,
        transmissionGears: 6,
      },
      weight: {
        curbWeight: 7500,
        grossRating: 9900,
      },
    },
  };
  const inspections = [
  {
    _id: "68527e219d1119fb0126f06a",
    name: "Fleet Movement Form",
    description: "",
    fleetId: "66ba2c3f34ec68dde0c50805",
    inspectedBy: {
      userId: "685278ce8923ea4a1e90ccda",
      name: "Inspector Name",
      email: "inspector@example.com",
    },
    inspectionDate: "2025-06-18T10:00:00.000Z",
  },
  // add more objects if needed
];
const serviceHistory = [
  {
    _id: "68527e219d1119fb0126f06a",
    odometer: "JHGF679696",
    startDate: "2025-06-10T10:00:00.000Z",
    completionDate: "2025-06-18T10:00:00.000Z",
    vendor: "Hashim"
  },
  // add more objects if needed
];

    const tabs = [
      {
        name: "Overview",
        content: (
          <Overview
            basicDetails={allDetails.basicDetails}
            driver={allDetails.basicDetails.driver}
            owner={allDetails.basicDetails.owner}
          />
        ),
      },
      {
        name: "Specifications",
        content: (
          <Specifications
            specification={allDetails.specification}
            basicDetails={allDetails.basicDetails} // ✅ Pass this too
          />
        ),
      },

      {
        name: "Inspection",
        content: <Inspection inspections={inspections} />, // ✅ Pass as prop
      },
      {
        name: "Service History",
        content: <ServiceHistory serviceHistory={serviceHistory} />, // ✅ Pass as prop
      },
    ];
  


  return (
    <div>
   <div className="p-4 space-y-1">
  <div className="flex items-center gap-1">
      <span className="text-gray-600 font-medium">Fleet Id:</span>
      <span className="text-black">
        {allDetails?.id || "12345678987"}
      </span>
    </div>

  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
    <div className="flex items-center gap-1">
      <span className="text-gray-600 font-medium">Name:</span>
      <span className="text-black">
        {allDetails?.basicDetails?.driverCarModel || "Honda"}
      </span>
    </div>

    <div className="flex items-center gap-1">
      <span className="text-gray-600 font-medium">Status:</span>
      <StatusBadge action={allDetails?.basicDetails?.status || "Active"} />
    </div>
  </div>
</div>



      <TabGroup>
        <TabList className="flex space-x-4 border-b mb-4 px-4">
          {tabs.map((tab, idx) => (
            <Tab
              key={idx}
              className={({ selected }) =>
                `px-4 py-2 bg-transparent border-b-2 outline-none cursor-pointer  ${
                  selected
                    ? "border-black text-black"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`
              }
            >
              {tab.name}
            </Tab>
          ))}
        </TabList>

        <TabPanels className="p-4">
          {tabs.map((tab, idx) => (
            <TabPanel key={idx}>{tab.content}</TabPanel>
          ))}
        </TabPanels>
      </TabGroup>
    </div>
  );
}
