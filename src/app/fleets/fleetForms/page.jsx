import React from "react";

import {
  Tab,
  TabGroup,
  TabList,
  TabPanels,
  TabPanel,
} from "@headlessui/react";

import FleetInformation from "./basicDetails/fleetInfo";
import OwnerDetails from "./basicDetails/ownerDetails";
import Dimensions from "./basicDetails/dimensions";
import WheelsAndTires from "./basicDetails/wheelsandtires";
import Transmission from "./basicDetails/transmission";
import Engine from "./basicDetails/engine";


const FleetForm = () => {
    const tabs = [
    { section: "Basic Details", tabs: [
      { name: "Fleet Information", content: <FleetInformation /> },
      { name: "Owner Details", content: <OwnerDetails /> },
    ]},
    { section: "Specification", tabs: [
      { name: "Dimensions", content: <Dimensions /> },
      { name: "Wheels and Tires", content: <WheelsAndTires /> },
      { name: "Transmission", content: <Transmission /> },
      { name: "Engine", content: <Engine /> },
    ]}
  ];

  const allTabs = [...tabs[0].tabs, ...tabs[1].tabs]; 

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Fleet Information Form</h1>

      <TabGroup as="div" className="flex gap-6">
        {/* Left Side - Tab Panels */}
        <TabPanels className="flex-1 bg-white border border-gray-200 rounded shadow p-6">
          {allTabs.map((tab, idx) => (
            <TabPanel key={idx}>{tab.content}</TabPanel>
          ))}
        </TabPanels>

        {/* Right Side - Sidebar Tab List */}
        <div className="w-60 sticky top-6 h-fit bg-gray-50 rounded-lg p-3">
          <TabList className="flex flex-col gap-1">
            {tabs.map((section, sIdx) => (
              <div key={sIdx} className="mb-3">
                <h2 className="text-xs font-semibold text-gray-700 mb-1 tracking-wide uppercase">
                  {section.section}
                </h2>
                <div className="flex flex-col gap-1">
                  {section.tabs.map((tab, idx) => (
                    <Tab
                      key={`${section.section}-${tab.name}`}
                      className={({ selected }) =>
                        `block w-full text-left text-sm px-3 py-1.5 font-medium transition-all duration-200 rounded-r-md border-l-4 focus:outline-none focus:ring-0 ${
                          selected
                            ? "bg-white text-gray-600 border-gray-500"
                            : "bg-gray-50 text-gray-600 border-transparent hover:text-gray-500 hover:border-gray-300 hover:bg-white"
                        }`
                      }
                    >
                      {tab.name}
                    </Tab>
                  ))}
                </div>
              </div>
            ))}
          </TabList>
        </div>
      </TabGroup>
    </div>
  );
} 

export default FleetForm;