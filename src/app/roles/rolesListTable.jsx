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
import roleService from "./service/roles.service";


const RolesListTable = () => {
  const [statusFilter, setStatusFilter] = useState("");
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false); 
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const limit = 10;
  const lastQueryRef = useRef({});

  const header = ["Action", "Name", "Status", "Type", "Permissions", "Description"];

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
      const resp = await roleService.getAllRoles(query);
      setRoles(resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch vendor data", error);
      setRoles([]);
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

  const handleSearchChange = (e) => {
    setPage(1);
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
                  <TableCell className="px-4 py-2">{item?.permissions || "-"}</TableCell>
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
