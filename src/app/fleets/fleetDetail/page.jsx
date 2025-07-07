import { Tab ,TabGroup,TabList,TabPanels,TabPanel} from "@headlessui/react";
import Overview from "./overview";
import Specifications from "./specifications";
import Inspection from "./inspections";

export default function FleetDetails() {
  const tabs = [
    { name: "Overview", content: <Overview/> },
    { name: "Specifications", content: <Specifications/> },
    { name: "Inspection", content:<Inspection/>},
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold p-4">Fleet Detail</h1>

      <TabGroup>
        <TabList className="flex space-x-4 border-b mb-4 px-4">
          {tabs.map((tab, idx) => (
            <Tab
              key={idx}
              className={({ selected }) =>
                `px-4 py-2 bg-transparent border-b-2 outline-none ${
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

        <TabPanels className="p-4 bg-gray-50 rounded">
          {tabs.map((tab, idx) => (
            <TabPanel key={idx}>{tab.content}</TabPanel>
          ))}
        </TabPanels>
      </TabGroup>
    </div>
  );
}
