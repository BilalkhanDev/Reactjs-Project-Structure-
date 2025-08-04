import React, { useEffect, useState } from "react";
import {
  Tab,
  TabGroup,
  TabList,
  TabPanels,
  TabPanel,
} from "@headlessui/react";
import Transmission from "./specification/TransmissionForm";
import Engine from "./specification/EngineForm";
import Fuel from "./specification/FuelForm";
import Weight from "./specification/WeightForm";
import Performance from "./specification/PerformanceForm";
import { useParams } from "react-router-dom";
import Wheels from "./specification/WheelForm";
import OverviewForm from "./OverviewForm";
import fleetService from "../service/fleet.service";
import { useLocation } from "react-router-dom";
import DimensionForm from "./specification/DimensionForm";

const FleetForm = () => {
  const { id: fleetId } = useParams();
  const location = useLocation();
  const [activeTabIndex, setActiveTabIndex] = useState(location.state?.tabIndex || 0);

  // State for fetched data
  const [engineData, setEngineData] = useState(null);
  const [fuelData, setFuelData] = useState(null);
  const [weightData, setWeightData] = useState(null);
  const [performanceData, setPerformanceData] = useState(null);
  const [transmissionData, setTransmissionData] = useState(null);
  const [wheelAndTireData, setWheelAndTireData] = useState(null);
  const [dimensionData, setDimensionData] = useState(null);
  const [basicDeltailsData, setBasicDeltailsData] = useState(null);
  const [specificationDetails, setSpecfDetail]=useState({
    engine:{},
    fuel:{},
    transmission:{},
    wheel:{},
    weight:{},
    performance: {},
    dimension: {}
  })


 const getDetails = async () => {
    if(activeTabIndex === 0){
     const response=  await fleetService.getFleetsOverview(fleetId)
     setBasicDeltailsData(response)
    }else{
      const response=await fleetService.getFleetsSpecifications(fleetId)
      setSpecfDetail(response || {})
      
    }
  }
  useEffect(()=>{
  if(fleetId && fleetId !==undefined){
     getDetails()
  }
  if (location.state) {
    if (location.state.engineData) {
      setEngineData(location.state.engineData);
    }
    if (location.state.transmissionData) {
      setTransmissionData(location.state.transmissionData);
    }
    if (location.state.fuelData) {
      setFuelData(location.state.fuelData);
    }
    if (location.state.weightData) {
      setWeightData(location.state.weightData);
    }
    if (location.state.wheelAndTireData) {
      setWheelAndTireData(location.state.wheelAndTireData);
    }
    if (location.state.dimensionData) {
      setDimensionData(location.state.dimensionData);
    }
  }
  },[fleetId,activeTabIndex,location.state])
  
  const tabs = [
    {
      section: "",
      tabs: [
        { name: "Fleet Information", content: <OverviewForm isEdit={!!basicDeltailsData}  initialData={basicDeltailsData} fleetId={fleetId}/> },
        {
          name: "Wheels and Tires",
          content: <Wheels isEdit={!!wheelAndTireData} initialData={specificationDetails.wheel} fleetId={fleetId} />,
        },
        {
          name: "Transmission",
          content: <Transmission isEdit={!!transmissionData} initialData={specificationDetails.transmission} fleetId={fleetId} />,
        },
        {
          name: "Engine",
          content: <Engine isEdit={!!engineData} initialData={specificationDetails.engine} fleetId={fleetId} />,
        },
        {
          name: "Fuel / Oil",
          content: <Fuel isEdit={!!fuelData} initialData={specificationDetails.fuel} fleetId={fleetId} />,
        },
        {
          name: "Weight",
          content: <Weight isEdit={!!weightData} initialData={specificationDetails.weight} fleetId={fleetId} />,
        },
        {
          name: "Performance",
          content: <Performance isEdit={!!performanceData} initialData={specificationDetails.performance} fleetId={fleetId} />,
        },
        {
          name: "Dimensions",
          content: <DimensionForm isEdit={!!dimensionData} initialData={specificationDetails.dimension} fleetId={fleetId} />,
        },
      ],
    },
  ];

  const allTabs = [...tabs[0].tabs];
  

  return (
    <div>
      <TabGroup selectedIndex={activeTabIndex} onChange={setActiveTabIndex} as="div" className="grid grid-cols-[210px_1fr]">
        {/* Sidebar */}
        <div className="sticky top-6 h-fit rounded-lg p-6">
          <TabList className="flex flex-col gap-1">
            {allTabs.map((tab, idx) => (
              <Tab
                key={tab.name}
                className={({ selected }) =>
                  `block text-left px-3 py-1.5 font-medium transition-all duration-200 rounded-r-md border-l-4 focus:outline-none focus:ring-0 ${
                    selected
                      ? "text-gray-600 border-gray-500 bg-gray-100"
                      : "text-gray-600 border-transparent hover:text-gray-500 hover:border-gray-300 hover:bg-white/60"
                  }`
                }
              >
                {tab.name}
              </Tab>
            ))}
          </TabList>
        </div>

        {/* Tab Panels */}
        <TabPanels className="rounded px-6 bg-white">
          {allTabs.map((tab, idx) => (
            <TabPanel key={idx}>{tab.content}</TabPanel>
          ))}
        </TabPanels>
      </TabGroup>
    </div>
  );
};

export default FleetForm;
