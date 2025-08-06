import { useEffect, useState } from "react";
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
  const [loading, setLoading] = useState(true);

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

  // Fetch drivers
  const fetchDrivers = async () => {
    try {
      setLoading(true);
      const res = await driverService.getAllDrivers();
      setDrivers(res?.results || []);
    } catch (error) {
      console.error("Failed to fetch drivers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);
  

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
                placeholder="Search drivers…"
                aria-label="Search"
                className="placeholder:text-gray-400"
              />
            </InputGroup>

            {/* Status Filter */}
            <div className="relative">
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-white px-4 py-1 text-sm hover:bg-gray-200"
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
          </div>

          {/* Right Section: Pagination */}
          <div className="flex items-center text-sm gap-2">
            <span className="text-gray-600">
              1 – {drivers?.results?.length} of {drivers?.results?.length}
            </span>
            <button
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition"
              disabled
            >
              <ChevronLeftIcon className="size-4 text-gray-600" />
            </button>
            <button
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 transition"
            >
              <ChevronRightIcon className="size-4 text-gray-600" />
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
