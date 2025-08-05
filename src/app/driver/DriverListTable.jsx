import { useEffect, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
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

const DriverListTable = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const header = [
    "Name",
    "Contact No.",
    "Service Area(s)",
    "Email",
    "Address",
    "Zip Code",
    "Created At",
    "Action",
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
      <div className="mb-4 bg-gray-100 p-4 rounded-md">
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex gap-2 flex-wrap items-center">
            <InputGroup>
              <MagnifyingGlassIcon />
              <Input name="search" placeholder="Search…" aria-label="Search" />
            </InputGroup>
          </div>

          <div className="flex items-center gap-4">
            <Select>
              <option value="">Select Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
          </div>
          {/* Pagination Controls */}
          <div className="flex items-center text-sm gap-2">
            <span className="text-gray-600">
              1 – {drivers?.results?.length} of {drivers?.results?.length}
            </span>
            <button className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50" disabled>
              <ChevronLeftIcon className="size-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center border rounded">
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
                <TableHeader key={index} className="text-left">
                  {item}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {drivers?.results?.length > 0 ? (
              drivers?.results?.map((driver) => (
                <TableRow key={driver._id}>
                  <TableCell>{driver.firstName}</TableCell>
                  <TableCell>{driver.contactNumber}</TableCell>
                  <TableCell>{driver.serviceArea}</TableCell>
                  <TableCell>{driver.createAt}</TableCell>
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
                  <TableCell>
                    <NavLink to={`/drivers/${driver._id}`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>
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
