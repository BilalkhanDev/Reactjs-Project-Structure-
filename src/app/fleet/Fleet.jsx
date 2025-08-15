import { Tab, TabGroup, TabList, TabPanels, TabPanel } from "@headlessui/react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, HashtagIcon } from "@heroicons/react/16/solid";
import { Heading } from "components/heading";
import { Button } from "components/button";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, Fragment } from "react";
import { StatusBadge } from "components/badges/StatusBadge";
import { useNavigate, useParams } from "react-router-dom";
import { MagnifyingGlassIcon, PlusIcon,ChevronDownIcon,} from "@heroicons/react/16/solid";
import OverviewDetails from './details/OverviewDetails.jsx'
import { useEffect } from "react";

import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "components/dropdown";
import SpecificationDetails from "./details/SpecificationDetails.jsx";
import ServiceDetails from "./details/ServiceDetails.jsx";
import GenericModal from "../../theme/components/modals/genericModal.jsx";
import IssueForm from "./forms/IssueForm.jsx";
import { Badge } from "components/badges/badge.jsx";
import InspectionList from "./list/InspectionList.jsx";
import InspectionTable from "./list/InspectionTable.jsx";
import fleetService from "./service/fleet.service.js";


function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function FleetDetails() {
  const { fleetId } = useParams();
  const location = useLocation();
  const initialTabIndex = location.state?.tabIndex ?? 0;
  const [selectedTabIndex, setSelectedTabIndex] = useState(initialTabIndex);
  const [basicDetails, setBasicDetails] = useState({});
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [inspectionModal, setInspectionModal] = useState(false);
  let [hoveredIndex, setHoveredIndex] = useState(null);
  const [loading, setLoading] = useState(false);

   async function fetchFleetData() {
    setLoading(true)
      try {
        const response = await fleetService.getFleetById(fleetId);
          setBasicDetails(response|| {});
          setLoading(false)
      } catch (error) {
        console.error("Error fetching fleet data sequentially:", error);
        return null;
        setLoading(false)
      }
    }
  
    useEffect(() => {
      if(initialTabIndex==0){
      fetchFleetData()
      }
    }, [fleetId]);
  let timeoutRef = useRef(null);
  const tabs = [
    {
      name: "Overview",
      content: <OverviewDetails basicDetails={basicDetails} loading={loading} />,
    },
    {
      name: "Specifications",
      content: <SpecificationDetails />,
    },

    {
      name: "Inspection",
      content: <InspectionTable fleetId={fleetId} />,
    },
    {
      name: "Service History",
      content: <ServiceDetails />,
    },
  ];
  const navigate = useNavigate();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const tabParam = queryParams.get("tab");

    if (tabParam) {
      const tabIndex = tabs.findIndex(
        (tab) => tab.name.toLowerCase() === tabParam.toLowerCase()
      );
      if (tabIndex !== -1) {
        setSelectedTabIndex(tabIndex);
      }
    }
  }, [location.search]); // 🟢 Runs when URL changes

  const handleNavigate = (page) => {
    if (page === "service") {
      navigate(`/fleets/${fleetId}/service/add`);
    } else if (page === "issue") {
      setIsIssueModalOpen(true);
    } else if (page === "inspection") {
      setInspectionModal(true);
    } else if (page === "fleet") {
      navigate(`/fleets/${fleetId}/edit`);
    } else {
      console.warn("Unknown page:", page);
    }
  };
  const closeIssueModal = () => {
    setIsIssueModalOpen(false);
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
        <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <Heading className="text-xl font-semibold text-gray-800">{basicDetails?.driverCarModel}</Heading>
              </div>
              <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                <HashtagIcon className="w-4 h-4" />
                {basicDetails?._id ? basicDetails._id.slice(0, 5) : ""}
                <StatusBadge action={basicDetails.status || "-"} />
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={() => handleNavigate("fleet")}>Edit</Button>
            {/* <Button onClick={handleCreateFleet}>Create</Button> */}
            <div className="relative">
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Add
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
                <DropdownMenu anchor="bottom end">
                  {/* <DropdownItem
                    onClick={handleCreateFleet}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <PlusIcon className="size-4 text-gray-600" />
                    <span>Add Fleet</span>
                  </DropdownItem> */}
                  <DropdownItem
                    onClick={() => handleNavigate("service")}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <PlusIcon className="size-4 text-gray-600" />
                    <span>Add Service</span>
                  </DropdownItem>
                  <DropdownItem
                    onClick={() => handleNavigate("issue")}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <PlusIcon className="size-4 text-gray-600" />
                    <span>Add Issue</span>
                  </DropdownItem>
                  <DropdownItem
                    onClick={() => handleNavigate("inspection")}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <PlusIcon className="size-4 text-gray-600" />
                    <span>Add Inspection</span>
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </div>

        <TabGroup
          selectedIndex={selectedTabIndex}
          onChange={setSelectedTabIndex}
          className="mt-8"
        >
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
        {isIssueModalOpen && (
          <GenericModal
            isOpen={isIssueModalOpen}
            title="Add"
            onClose={closeIssueModal}
          >
            <IssueForm fleetId={fleetId} closeModal={closeIssueModal} />
          </GenericModal>
        )}
        {inspectionModal && (
          <GenericModal
            isOpen={inspectionModal}
            title="Select In-Built Inspection Form"
            onClose={() => setInspectionModal(false)}
          >
            <InspectionList fleetId={fleetId} />
          </GenericModal>
        )}
      </>
    </div>
  );
}