import {
  ChevronDownIcon,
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
import { Dropdown, DropdownItem, DropdownMenu, DropdownButton } from "components/dropdown";
import { Input, InputGroup } from "components/input";
import { StatusBadge } from "components/badges/StatusBadge";
import TableNoData from "components/no-data-palceholders/NoTableData";
import TableSkeleton from "components/skeltons/tableSkelton";
import Pagination from "../common/Pagination";
import { useState, useRef, useEffect } from "react";

const STATIC_ROLES = [
  {
    _id: "1",
    name: "Owner",
    isActive: true,
    type: "System",
    permission: "read/write all",
    description: "Full access to all fleets, users, and settings.",
  },
  {
    _id: "2",
    name: "Fleet Manager",
    isActive: true,
    type: "Operational",
    permission: "manage fleets, users, trips",
    description: "Oversees fleets, assignments, and scheduling.",
  },
  {
    _id: "3",
    name: "Dispatcher",
    isActive: true,
    type: "Operational",
    permission: "assign trips, view drivers",
    description: "Creates and assigns trips, monitors progress.",
  },
  {
    _id: "4",
    name: "Driver",
    isActive: true,
    type: "Field",
    permission: "view own trips, update status",
    description: "Sees assigned trips and updates trip status.",
  },
  {
    _id: "5",
    name: "Mechanic",
    isActive: false,
    type: "Maintenance",
    permission: "update service, view vehicles",
    description: "Handles maintenance logs and service tasks.",
  },
  {
    _id: "6",
    name: "Safety Officer",
    isActive: true,
    type: "Compliance",
    permission: "view audits, incidents",
    description: "Ensures safety compliance and incident reviews.",
  },
  {
    _id: "7",
    name: "Accountant",
    isActive: false,
    type: "Finance",
    permission: "view billing, export reports",
    description: "Billing, invoices, and financial reports.",
  },
  {
    _id: "8",
    name: "Supervisor",
    isActive: true,
    type: "Operational",
    permission: "approve requests, view teams",
    description: "Team approvals and oversight.",
  },
  {
    _id: "9",
    name: "HR",
    isActive: true,
    type: "Administration",
    permission: "manage users, roles",
    description: "User onboarding and role assignments.",
  },
  {
    _id: "10",
    name: "Viewer",
    isActive: true,
    type: "ReadOnly",
    permission: "read-only",
    description: "Can only view dashboards and lists.",
  },
  {
    _id: "11",
    name: "Auditor",
    isActive: false,
    type: "Compliance",
    permission: "read logs, export",
    description: "Periodic audits and exports.",
  },
  {
    _id: "12",
    name: "Operations Analyst",
    isActive: true,
    type: "Analytics",
    permission: "view reports, KPIs",
    description: "Analytics and KPI dashboards.",
  },
];

const RolesListTable = () => {
  const [statusFilter, setStatusFilter] = useState("");
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false); // static -> no loading needed
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const limit = 10;
  const lastQueryRef = useRef({});

  const header = ["Action", "Name", "Status", "Type", "Permission", "Description"];

  const applyFilters = (currentPage = 1, status = "", search = "") => {
    const query = { page: currentPage, status, search };
    if (JSON.stringify(query) === JSON.stringify(lastQueryRef.current)) return;
    lastQueryRef.current = query;

    // Filter by status
    let filtered = [...STATIC_ROLES];
    if (status === "Active") filtered = filtered.filter((r) => r.isActive);
    if (status === "InActive") filtered = filtered.filter((r) => !r.isActive);

    // Pagination
    const start = (currentPage - 1) * limit;
    const paginated = filtered.slice(start, start + limit);

    setTotalResults(filtered.length);
    setRoles(paginated);
  };

  useEffect(() => {
    applyFilters(page, statusFilter, searchTerm);
  }, [page, statusFilter]);

  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      applyFilters(1, statusFilter, searchTerm);
    }, 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const handleStatusFilterChange = (status) => {
    setPage(1);
    setStatusFilter(status);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <>
      {/* Filters */}
      <div className="mb-4 rounded-md bg-white mt-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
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
                  <DropdownItem onClick={() => handleStatusFilterChange("Active")}>
                    Active
                  </DropdownItem>
                  <DropdownItem onClick={() => handleStatusFilterChange("InActive")}>
                    Inactive
                  </DropdownItem>
                  <DropdownItem onClick={() => handleStatusFilterChange("")}>
                    All
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>

          {/* Pagination */}
          <Pagination
            page={page}
            limit={limit}
            totalResults={totalResults}
            onPageChange={(newPage) => setPage(newPage)}
          />
        </div>
      </div>

      {loading ? (
        <TableSkeleton columns={6} rows={5} />
      ) : (
        <Table className="border border-gray-200 w-full rounded-md">
          <TableHead className="bg-gray-50">
            <TableRow>
              {header.map((item, index) => (
                <TableHeader
                  key={index}
                  className={
                    item === "Action"
                      ? "text-center w-16"
                      : item === "Status"
                      ? "text-center w-24"
                      : "text-left px-4 py-2"
                  }
                >
                  {item}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {roles.length > 0 ? (
              roles.map((item) => (
                <TableRow key={item._id}>
                  <TableCell className="text-center">
                    <NavLink to={`/roles/edit/${item._id}`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="mx-auto text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>

                  <TableCell className="px-4 py-2">{item?.name || "-"}</TableCell>

                  <TableCell className="text-center">
                    <StatusBadge action={item.isActive ? "active" : "inactive"} />
                  </TableCell>

                  <TableCell className="px-4 py-2">{item?.type || "-"}</TableCell>

                  {/* match header order: Permission before Description */}
                  <TableCell className="px-4 py-2">{item?.permission || "-"}</TableCell>
                  <TableCell className="px-4 py-2">{item?.description || "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={header.length} className="text-center py-8">
                  <TableNoData title="No roles found." />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </>
  );
};

export default RolesListTable;
