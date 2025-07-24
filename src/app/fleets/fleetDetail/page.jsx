import { Tab, TabGroup, TabList, TabPanels, TabPanel } from "@headlessui/react";
import Overview from "./overview";
import Specifications from "./specifications";
import Inspection from "./inspections";
import ServiceHistory from "./serviceHistory";
import { StatusBadge } from "../../common/extras";
import AddServiceForm from "./addServiceForm";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, HashtagIcon } from "@heroicons/react/16/solid";
import { Heading } from "../../../components/heading";
import { Badge } from "../../../components/badge";
import { Button } from "../../../components/button";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, Fragment } from "react";
import FleetForm from "../../fleets/fleetForms/page.jsx";
import { useNavigate, useParams } from "react-router-dom";


function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function FleetDetails() {

  let [hoveredIndex, setHoveredIndex] = useState(null);
  let timeoutRef = useRef(null);
  const tabs = [
    {
      name: "Overview",
      content: <Overview />,
    },
    {
      name: "Specifications",
      content: <Specifications />,
    },

    {
      name: "Inspection",
      content: <Inspection />,
    },
    {
      name: "Service History",
      content: <ServiceHistory />,
    },
  ];
  const navigate = useNavigate();
  const { fleetId } = useParams();
  const handleCreateFleet = () => {
    console.log("FleetId",fleetId)
    navigate(`/fleets/${fleetId}/edit`);
  };

  return (
  <div>
    <div className="max-lg:hidden">
      
      <Link
        to="/fleets"
        className="inline-flex items-center gap-2 text-sm/6 text-zinc-500 dark:text-zinc-400"
      >
        <ChevronLeftIcon className="size-4 fill-zinc-400 dark:fill-zinc-500" />
        Fleets
      </Link>
    </div>
      <>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Heading>Honda</Heading>
                <Badge color="lime">Active</Badge>
              </div>
              <div className="mt-2 text-sm/6 text-zinc-500 flex items-center gap-px">
                <HashtagIcon className="size-4" />
                12345678987
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Button onClick={handleCreateFleet}>Edit</Button>
          </div>
        </div>

        <TabGroup className="mt-8">
          <div className="relative">
            <div className="absolute inset-x-0 bottom-0 border-b-2 border-zinc-200" />
            <TabList
              as="nav"
              className="flex gap-2 overflow-x-auto"
              aria-label="Tabs"
            >
              {tabs.map((tab, idx) => (
                <Tab
                  key={idx}
                  as={Fragment}
                  className="outline-none focus:outline-none"
                >
                  {({ selected }) => (
                    <div
                      key={tab.name}
                      onMouseEnter={() => {
                        if (timeoutRef.current) {
                          window.clearTimeout(timeoutRef.current);
                        }
                        setHoveredIndex(idx);
                      }}
                      onMouseLeave={() => {
                        timeoutRef.current = window.setTimeout(() => {
                          setHoveredIndex(null);
                        }, 200);
                      }}
                      className={classNames(
                        selected
                          ? "text-zinc-950"
                          : "text-zinc-500 hover:text-zinc-700",
                        "min-w-[100px] cursor-pointer relative py-3 px-4 text-center text-sm font-medium transition-colors delay-150 hover:delay-0 outline-none focus:outline-none"
                      )}
                      aria-current={tab.current ? "page" : undefined}
                    >
                      <AnimatePresence>
                        {selected && (
                          <motion.span
                            className="absolute inset-0 border-b-2 border-zinc-950"
                            layoutId="hoverBackground"
                            initial={{ opacity: 0 }}
                            animate={{
                              opacity: 1,
                              transition: { duration: 0.15 },
                            }}
                            exit={{
                              opacity: 0,
                              transition: { duration: 0.15 },
                            }}
                          />
                        )}
                      </AnimatePresence>
                    <span className="relative z-10"> {tab.name}</span>
                    </div>
                  )}
                </Tab>
              ))}
            </TabList>
          </div>
          <TabPanels className="p-4">
            {tabs.map((tab, idx) => (
              <TabPanel key={idx}>{tab.content}</TabPanel>
            ))}
          </TabPanels>
        </TabGroup>
      </>
  </div>
);

}
