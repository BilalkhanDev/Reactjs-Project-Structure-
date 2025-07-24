import React from "react";

import {
  Tab,
  TabGroup,
  TabList,
  TabPanels,
  TabPanel,
} from "@headlessui/react";

import { useState } from "react";
import FleetInformation from "./basicDetails/fleetInfo";
import WheelsAndTires from "./basicDetails/wheelsandtires";
import Transmission from "./basicDetails/transmission";
import Engine from "./basicDetails/engine";
import Fuel from "./basicDetails/fuel";
import Weight from "./basicDetails/weight";
import Performance from "./basicDetails/performance";
import { useLocation, useParams } from "react-router-dom";


const FleetForm = () => {
  const { id: fleetId } = useParams();
  const location = useLocation();
  const tabIndexFromState = location.state?.tabIndex || 0;
  const fuelDataFromState = location.state?.fuelData || null;
  const weightDataFromState = location.state?.weightData || null;
  const engineDataFromState = location.state?.engineData || null;
  const transmissionDataFromState = location.state?.transmissionData || null;
  const wheelAndTireDataFromState = location.state?.wheelAndTireData || null;

  const [activeTabIndex, setActiveTabIndex] = useState(tabIndexFromState);

    const tabs = [
    { section: "", tabs: [
      { name: "Fleet Information", content: <FleetInformation /> },
    ]},
    { section: "", tabs: [
      { name: "Wheels and Tires", content: <WheelsAndTires isEdit={!!wheelAndTireDataFromState} initialData={wheelAndTireDataFromState} /> },
      { name: "Transmission", content: <Transmission isEdit={!!transmissionDataFromState} initialData={transmissionDataFromState} fleetId={fleetId} /> },
      { name: "Engine", content: <Engine isEdit={!!engineDataFromState} initialData={engineDataFromState} fleetId={fleetId} /> },
      { name: "Fuel / Oil", content: <Fuel isEdit={!!fuelDataFromState} initialData={fuelDataFromState} /> },
      { name: "Weight", content: <Weight isEdit={!!weightDataFromState} initialData={weightDataFromState} fleetId={fleetId} /> },
      { name: "Performance", content: <Performance /> },
    ]}
  ];

  const allTabs = [...tabs[0].tabs, ...tabs[1].tabs]; 
  return (
    <div>
      <TabGroup selectedIndex={activeTabIndex} onChange={setActiveTabIndex} as="div" className="grid grid-cols-[210px_1fr]">

        {/* Right Side - Sidebar Tab List */}
        <div className="sticky top-6 h-fit rounded-lg p-6">
          <TabList className="flex flex-col gap-1">
            {tabs.map((section, sIdx) => (
              <div key={sIdx}>
                {/* <h2 className="text-xs font-semibold text-gray-700 mb-1 tracking-wide uppercase">
                  {section.section}
                </h2> */}
                <div className="flex flex-col gap-1">
                  {section.tabs.map((tab, idx) => (
                    <Tab
                      key={`${section.section}-${tab.name}`}
                      className={({ selected }) =>
                        `block text-left px-3 py-1.5 font-medium transition-all duration-200 rounded-r-md border-l-4 focus:outline-none focus:ring-0 ${
                          selected
                            ? "text-gray-600 border-gray-500 bg-gray-100"
                            : "text-gray-600 border-transparent hover:text-gray-500 hover:border-gray-300 hover:bg-white/60"
                        }`
                      }
                      title={tab.name}
                    >
                      {tab.name}
                    </Tab>
                  ))}
                </div>
              </div>
            ))}
          </TabList>
        </div>
        
        {/* Left Side - Tab Panels */}
        <TabPanels className="rounded px-6 bg-white">
        {allTabs.map((tab, idx) => (
          <TabPanel key={idx}>{tab.content}</TabPanel>
        ))}
      </TabPanels>
      </TabGroup>
    </div>
  );
} 

export default FleetForm;