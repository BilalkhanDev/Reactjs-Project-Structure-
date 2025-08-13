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
import TableSkeleton from "components/skeltons/tableSkelton";
import { useState, useRef, useEffect } from "react";
import GenericModal from "../../../theme/components/modals/genericModal.jsx";
import Driver from "../forms/Driver.jsx";
import fleetService from "../service/fleet.service.js";


const FleetListTable = () => {
  const [statusFilter, setStatusFilter] = useState();
  const [createFleet, setCreateFleet] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const limit = 10;
  const isFirstRender = useRef(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFleet, setSelectedFleet] = useState(null);
  const lastQueryRef = useRef({});

  const header = [
    "Actions",
    "Name",
    "Status",
    "Operator",
    "Year",
    "Make & Model",
    "VIN",
    "Fuel Type",
    "Group",
    "Current Meter",
    "License Plate",
  ];

  const fetchData = async (currentPage = 1, status = "", search = "") => {
    const query = {
      limit,
      page: currentPage,
    };
    if (status) {
      query.isActive = status === "Active";
    }
    if (search) {
      query.search = search;
    }
    if (
      JSON.stringify(query) === JSON.stringify(lastQueryRef.current)
    ) {
      return;
    }
    lastQueryRef.current = query;
    setLoading(true);
    try {
      const query = { limit, page: currentPage };
      if (status) {
        query.isActive = status === "Active" ? true : false;
      }
      const resp = await fleetService.getAllFleets(query);
      setCreateFleet(resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch create data", error);
      setCreateFleet([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      fetchData(page, statusFilter);
    } else {
      fetchData(page, statusFilter);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchData(1, statusFilter, searchTerm);
      setPage(1);
    }, 600);
    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const handleStatusFilterChange = (status) => {
      setPage(1);
      setStatusFilter(status);
    };
    
    const handleNextPage = () => {
      if (page * limit < totalResults) {
        setPage((prev) => prev + 1);
      }
    };

    const handlePrevPage = () => {
      if (page > 1) {
        setPage((prev) => prev - 1);
      }
    };

  const handleOpenModal = (fleet) => {
    setSelectedFleet(fleet);
    setIsModalOpen(true);
  };

const handleCloseModal = () => {
  setIsModalOpen(false);
  setSelectedFleet(null);
};

const handleSearchChange = (e) => {
    setPage(1);
    setSearchTerm(e.target.value);
  };
  const handleAssignComplete =async () => {
    console.log("Callaed")
await  fetchData(page, statusFilter, searchTerm);
};

  return (
    <>
      <div className="mb-4 bg-gray-100 p-3 rounded-md">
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
            <InputGroup className="w-72">
              <MagnifyingGlassIcon className="text-gray-400" />
              <Input
                name="search"
                placeholder="Search"
                aria-label="Search"
                value={searchTerm}
                onChange={handleSearchChange}
                className="placeholder:text-gray-400"
            />
            </InputGroup>
            {/* Status Filter */}
            <div className="relative">
            <Dropdown>
              <DropdownButton
                outline
                className="rounded-full bg-white text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
              >
                {statusFilter || "Status"}
                <ChevronDownIcon className="ml-1 w-4 h-4" />
              </DropdownButton>

              <DropdownMenu>
                <DropdownItem onClick={() => handleStatusFilterChange("Active")}>Active</DropdownItem>
                <DropdownItem onClick={() => handleStatusFilterChange("InActive")}>Inactive</DropdownItem>
                <DropdownItem onClick={() => handleStatusFilterChange("")}>All</DropdownItem>
              </DropdownMenu>
            </Dropdown>
            </div>
          </div>

          {/* Right Section: Pagination */}
          <div className="flex items-center text-sm gap-2">
            <span className="text-gray-600">
            {createFleet.length > 0
              ? `${(page - 1) * limit + 1} – ${(page - 1) * limit + createFleet.length}`
              : 0} of {totalResults}
          </span>
          <button
            onClick={handlePrevPage}
            className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
            disabled={page === 1}
          >
            <ChevronLeftIcon className="size-4" />
          </button>
          <button
            onClick={handleNextPage}
            className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
            disabled={page * limit >= totalResults}
          >
            <ChevronRightIcon className="size-4" />
          </button>
          </div>
        </div>
      </div>
        {loading ? (
        <TableSkeleton columns={5} rows={5} />
      ) : (
      <Table
        bleed
        className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full"
      >
        <TableHead>
          <TableRow>
              {header.map((item, index) => (
                <TableHeader
                  key={index}
                  className={
                    item === "Actions"
                      ? "text-center w-20"
                      : item === "Status"
                      ? "text-center w-24"
                      : "text-left"
                  }
                >
                  {item}
                </TableHeader>
              ))}
            </TableRow>
        </TableHead>
        <TableBody>
          {createFleet.length > 0 ? (
            createFleet.map((fleet) => (
              <TableRow key={fleet._id}>
                <TableCell>
                  <NavLink to={`/fleets/${fleet._id}`}>
                    <EyeIcon className="cursor-pointer mx-auto size-5" />
                  </NavLink>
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
                  <StatusBadge action={fleet?.status} />
                </TableCell>
                <TableCell>
                  <button
                    onClick={() => handleOpenModal(fleet)}
                    style={{ color: "oklch(0.54 0.09 155.41)" }}
                    className="underline hover:opacity-80"
                  >
                    {fleet?.assigned_driver?.firstName || "Unassigned"}
                  </button>
                </TableCell>

                <TableCell>{fleet?.driverCarYear || ""}</TableCell>
                <TableCell>{fleet?.driverCarModel || ""}</TableCell>
                <TableCell>{fleet?.vin || ""}</TableCell>
                <TableCell>
                  {fleet?.fuelType?.name}
                </TableCell>
                <TableCell>{fleet?.group?.name || "St pauls"}</TableCell>
                <TableCell>{fleet?.realOdometer || "0 mi"}</TableCell>
                <TableCell>{fleet?.driverCarNumber || ""}</TableCell>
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
      )}
      <GenericModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Assign Driver"
      >
        <Driver closeModal={handleCloseModal} fleet={selectedFleet} onAssignComplete={handleAssignComplete} />
      </GenericModal>
    </>
  );
};

export default FleetListTable;