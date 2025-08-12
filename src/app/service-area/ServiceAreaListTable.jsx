import {
  EyeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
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
import { NavLink, useNavigate } from "react-router-dom";
import { Checkbox, CheckboxField } from 'components/checkbox';
import { Input, InputGroup } from 'components/input';
import { StatusBadge } from "components/badges/StatusBadge";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { Dropdown, DropdownItem, DropdownMenu,DropdownButton } from 'components/dropdown';
import { FunnelIcon} from "@heroicons/react/24/outline";
import { useState, useEffect, useRef } from "react";
import TableSkeleton from "components/skeltons/tableSkelton";
import serviceAreaService from "./service/serviceArea.service";

const ServiceAreaListTable = () => {

  const [statusFilter, setStatusFilter] = useState();
  const [serviceAreas, setServiceAreas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const limit = 10;
  const lastQueryRef = useRef({});

  const header = ["Actions", "Name", "Description", "Zip Code", "Status"];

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
      const resp = await serviceAreaService.getAllServiceAreas(query);
      setServiceAreas(resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch service area data", error);
      setServiceAreas([]);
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
            {serviceAreas.length > 0
              ? `${(page - 1) * limit + 1} – ${(page - 1) * limit + serviceAreas.length}`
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
        <Table className="border border-gray-200 w-full rounded-md">
          <TableHead className="bg-gray-50">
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
          {serviceAreas.length > 0 ? (
            serviceAreas.map((item) => (
              <TableRow key={item._id}>
                  <TableCell>
                    <NavLink to={`/service-area/edit/${item._id}`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 mx-auto text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell className="font-medium">{item.description}</TableCell>
                <TableCell className="text-gray-600">
                  {Array.isArray(item.zipCodes)
                    ? item.zipCodes.join(", ")
                    : item.zipCodes}
                </TableCell>
                <TableCell className="text-center">
                  <StatusBadge action={item.isActive ? "active" : "inactive"} />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={header.length} className="text-center py-4">
                No service areas found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      )}
    </>
  );
};

export default ServiceAreaListTable;