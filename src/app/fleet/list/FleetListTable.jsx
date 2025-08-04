import {
  EyeIcon,
  ChevronDownIcon,
  FunnelIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon
} from "@heroicons/react/24/outline";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "components/table";
import { NavLink } from "react-router-dom";
import { Dropdown, DropdownButton, DropdownItem, DropdownMenu } from 'components/dropdown';
import { Checkbox, CheckboxField } from 'components/checkbox';
import { Input, InputGroup } from 'components/input';
import { StatusBadge } from "components/badges/StatusBadge";
import { fuelTypes } from "../../../constant/options/index.js";
import { useState } from "react";
import GenericModal from "../../../theme/components/modals/genericModal.jsx";
import Driver from "../forms/Driver.jsx";


const FleetListTable = ({ fleets }) => {
  const [statusFilter, setStatusFilter] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFleet, setSelectedFleet] = useState(null);
  const header = [
    "",
    "Name",
    "Operator",
    "Year",
    "Make & Model",
    "VIN",
    "Status",
    "Fuel Type",
    "Group",
    "Current Meter",
    "License Plate",
    "Actions",
  ];

  const handleOpenModal = (fleet) => {
    setSelectedFleet(fleet);
    setIsModalOpen(true);
  };

const handleCloseModal = () => {
  setIsModalOpen(false);
  setSelectedFleet(null);
};

 const filteredFleets = statusFilter
  ? fleets.results.filter((fleet) => (fleet.status || "").toLowerCase() === statusFilter.toLowerCase())
  : fleets.results;
  return (
    <>
      <div className="mb-4 bg-gray-100 p-4 rounded-md">
        {/* Tabs */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex gap-4 text-sm font-medium text-gray-600">
            <button className="border-b-2 border-black pb-1 text-black">
              All
            </button>
            <button className="hover:text-black">Assigned</button>
            <button className="hover:text-black">Unassigned</button>
            {/* <button className="hover:text-black">Archived</button>
          <button className="text-green-600 font-medium pl-4">+ Add Tab</button> */}
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          {/* Left controls */}
          <div className="flex gap-2 flex-wrap items-center">
            <InputGroup>
              <MagnifyingGlassIcon />
              <Input
                name="search"
                placeholder="Search&hellip;"
                aria-label="Search"
              />
            </InputGroup>
            <div className="flex gap-2 flex-wrap bg-[#f3f4f6] p-2 rounded-md">
              {/* Asset Type */}
              <div className="relative">
                <Dropdown>
                  <DropdownButton
                    outline
                    className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                  >
                    Asset Type
                    <ChevronDownIcon className="ml-1 w-4 h-4" />
                  </DropdownButton>
                  <DropdownMenu>
                    <DropdownItem onClick={() => console.log("Van")}>
                      Van
                    </DropdownItem>
                    <DropdownItem onClick={() => console.log("Sedan")}>
                      Sedan
                    </DropdownItem>
                    <DropdownItem onClick={() => console.log("Bus")}>
                      Bus
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>

              {/* Asset Group */}
              <div className="relative">
                <Dropdown>
                  <DropdownButton
                    outline
                    className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                  >
                    Asset Group
                    <ChevronDownIcon className="ml-1 w-4 h-4" />
                  </DropdownButton>
                  <DropdownMenu>
                    <DropdownItem>Group A</DropdownItem>
                    <DropdownItem>Group B</DropdownItem>
                    <DropdownItem>Group C</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>

              {/* Asset Status */}
              <div className="relative">
                <Dropdown>
                  <DropdownButton
                    outline
                    className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                  >
                    {statusFilter || "Status"}
                    <ChevronDownIcon className="ml-1 w-4 h-4" />
                  </DropdownButton>

                  <DropdownMenu>
                    <DropdownItem onClick={() => setStatusFilter("Active")}>
                      Active
                    </DropdownItem>
                    <DropdownItem onClick={() => setStatusFilter("Inactive")}>
                      Inactive
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>

              {/* Filters Button */}
              <div className="relative">
                <Dropdown>
                  <DropdownButton
                    outline
                    className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                  >
                    <FunnelIcon className="w-4 h-4 mr-1" />
                    Filters
                  </DropdownButton>
                  <DropdownMenu>
                    <DropdownItem>Custom Filter A</DropdownItem>
                    <DropdownItem>Custom Filter B</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
                {/* <button 
                className="flex items-center gap-1 rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm transition"
              >
                <FunnelIcon className="w-4 h-4 text-gray-500" />
                Filters
              </button> */}
              </div>
            </div>
          </div>
          {/* Right controls */}
          <div className="flex justify-end items-center text-sm gap-2">
            <span className="text-gray-600">
              1 – {filteredFleets?.length || 0} of{" "}
              {fleets?.total || fleets?.results?.length || 0}
            </span>

            <button
              className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
              disabled
            >
              <ChevronLeftIcon className="size-4" />
            </button>

            <button
              className="w-8 h-8 flex items-center justify-center border rounded"
              onClick={() => {
                /* your next page logic */
              }}
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>
      <Table
        bleed
        className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full"
      >
        <TableHead>
          <TableRow>
            <TableHeader className="first:pl-5">
              <CheckboxField>
                <Checkbox name="discoverability" value="show_on_events_page" />
              </CheckboxField>
            </TableHeader>
            {header.slice(1).map((item, index) => (
              <TableHeader key={index} className="text-left">
                {item}
              </TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredFleets && filteredFleets.length > 0 ? (
            filteredFleets?.map((fleet) => (
              <TableRow key={fleet._id}>
                <TableCell className="first:pl-5">
                  <CheckboxField>
                    <Checkbox
                      name="discoverability"
                      value="show_on_events_page"
                    />
                  </CheckboxField>
                </TableCell>
                <TableCell className="font-medium flex items-center gap-2">
                  {fleet?.imageUrl ? (
                    <img
                      src={fleet.imageUrl}
                      alt="Fleet"
                      className="w-8 h-8 object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-gray-300 rounded-md flex items-center justify-center text-xs font-semibold text-white">
                      {fleet?.tag?.charAt(0) || "F"}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span>#{fleet?.number || fleet?.name || "000"}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <button
                    onClick={() => handleOpenModal(fleet)}
                    style={{ color: "oklch(0.54 0.09 155.41)" }}
                    className="underline hover:opacity-80"
                  >
                    {fleet?.operator || "Unassigned"}
                  </button>
                </TableCell>

                <TableCell>{fleet?.driverCarYear || ""}</TableCell>
                <TableCell>{fleet?.driverCarModel || ""}</TableCell>
                <TableCell>{fleet?.vin || ""}</TableCell>
                <TableCell>
                  <StatusBadge action={fleet?.status} />
                </TableCell>
                <TableCell>
                  {fuelTypes.find((ft) => ft.value == fleet?.fuelType)?.label ||
                    ""}
                </TableCell>
                <TableCell>{fleet?.group || "St pauls"}</TableCell>
                <TableCell>{fleet?.realOdometer || "0 mi"}</TableCell>
                <TableCell>{fleet?.driverCarNumber || ""}</TableCell>
                <TableCell>
                  <NavLink to={`/fleets/${fleet._id}`}>
                    <EyeIcon className="cursor-pointer size-5" />
                  </NavLink>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={header.length} className="text-center py-4">
                No fleets found for this status
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <GenericModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Assign Driver"
      >
        <Driver closeModal={handleCloseModal} fleet={selectedFleet} />
      </GenericModal>
    </>
  );
};

export default FleetListTable;