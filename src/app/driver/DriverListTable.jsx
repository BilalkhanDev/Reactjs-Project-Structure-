import { useEffect, useState, useRef } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  ChevronDownIcon,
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
import { Input, InputGroup } from "components/input";
import { Select } from "components/select";
import { StatusBadge } from "components/badges/StatusBadge";
import TableSkeleton from "components/skeltons/tableSkelton";
import TableNoData from "components/no-data-palceholders/NoTableData";
import driverService from "./service/driver.service";
import { Dropdown, DropdownButton, DropdownItem, DropdownMenu } from 'components/dropdown';

const DriverListTable = () => {
  const [statusFilter, setStatusFilter] = useState();
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const limit = 10;
  const lastQueryRef = useRef({});

  const header = [
    "Action",
    "Name",
    "Contact No.",
    "Service Area(s)",
    "Email",
    "Address",
    "Zip Code",
    "Created At",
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

    if (JSON.stringify(query) === JSON.stringify(lastQueryRef.current)) {
      return;
    }
    lastQueryRef.current = query;

    setLoading(true);
    try {
      const resp = await driverService.getAllDrivers(query);
      setDrivers(resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch drivers data", error);
      setDrivers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(page, statusFilter, searchTerm);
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

    const handleSearchChange = (e) => {
    setPage(1);
    setSearchTerm(e.target.value);
  };
  

  return (
    <>
      {/* Filters */}
      <div className="mb-4 rounded-md bg-white mt-4">
        <div className="flex items-center justify-between flex-wrap gap-4">

          {/* Left Section: Search + Status */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* Wider Search */}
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
            {drivers.length > 0
              ? `${(page - 1) * limit + 1} – ${(page - 1) * limit + drivers.length}`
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


      {/* Table */}
      {loading ? (
        <TableSkeleton columns={8} rows={5} />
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
            {drivers?.length > 0 ? (
              drivers?.map((driver) => (
                <TableRow key={driver._id}>
                  <TableCell>
                    <NavLink to={`/drivers/${driver._id}`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 mx-auto text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>
                  <TableCell>
                    {`${driver.firstName || ""} ${driver.lastName || ""}`}
                  </TableCell>
                  <TableCell>{driver.contactNumber || "-"}</TableCell>
                  <TableCell>
                    {Array.isArray(driver.serviceAreas)
                      ? driver.serviceAreas.map((a) => a.name || a).join(", ")
                      : driver.serviceArea || "-"}
                  </TableCell>
                  <TableCell>{driver.email || "-"}</TableCell>
                  <TableCell>{driver.address || "-"}</TableCell>
                  <TableCell>{driver.zipcode || "-"}</TableCell>
                  <TableCell>
                    {driver.startDate
                      ? new Date(driver.startDate).toLocaleDateString()
                      : "-"}
                  </TableCell>
                  {/* <TableCell>
                    <StatusBadge action={driver.status || "active"} />
                  </TableCell> */}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={header.length}
                  className="text-center text-zinc-400"
                >
                  <TableNoData />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </>
  );
};

export default DriverListTable;
