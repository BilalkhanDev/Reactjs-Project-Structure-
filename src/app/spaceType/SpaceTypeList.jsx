import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon
} from "@heroicons/react/24/outline";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "components/table";
import { StatusBadge } from "../../theme/components/badges/statusBadge";
import { Button } from "components/button";
import { NavLink, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem, DropdownMenu, DropdownButton } from 'components/dropdown';
import { Input, InputGroup } from 'components/input';
import TableNoData from "components/no-data-palceholders/NoTableData";
import { useEffect, useState, useRef } from "react";
import spaceTypeService from "./service/spaceType.service";
import TableSkeleton from "components/skeltons/tableSkelton";
import { Heading } from "components/heading";

const SpaceTypeList = () => {
  const [statusFilter, setStatusFilter] = useState("");
  const [spaceTypesDetails, setSpaceTypeDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const limit = 10;
  const navigate = useNavigate();
  const lastQueryRef = useRef({});

  const header = [
    "Actions",
    "Name",
    "Description",
    "Level Of Service",
    "Load Time",
    "Unload Time",
    "Created At",
    "Status",
  ];

  const fetchData = async (currentPage = 1, status = "", search = "") => {
    const query = { limit, page: currentPage };
    if (status) query.isActive = status === "Active";
    if (search) query.search = search;

    if (JSON.stringify(query) === JSON.stringify(lastQueryRef.current)) {
      return;
    }
    lastQueryRef.current = query;

    setLoading(true);
    try {
      const resp = await spaceTypeService.getSpaceTypes(query);
      setSpaceTypeDetails(resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch space types", error);
      setSpaceTypeDetails([]);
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

  const handleCreateSpaceType = () => {
    navigate("/spaceType/add");
  };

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

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <h1 className="text-xl font-semibold">Space Types</h1>
        </div>
        <div className="relative">
          <Button onClick={handleCreateSpaceType}>Add</Button>
        </div>
      </div>

      <div className="mb-4 rounded-md bg-white mt-4">
        <div className="flex items-center justify-between flex-wrap gap-4">

          {/* Search + Filter */}
          <div className="flex items-center gap-4 flex-wrap">
            <InputGroup className="w-72">
              <MagnifyingGlassIcon className="text-gray-400" />
              <Input
                name="search"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => {
                  setPage(1);
                  setSearchTerm(e.target.value);
                }}
                className="placeholder:text-gray-400"
              />
            </InputGroup>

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

          {/* Pagination */}
          <div className="flex justify-end items-center text-sm gap-2">
            <span className="text-gray-600">
              {spaceTypesDetails.length > 0
                ? `${(page - 1) * limit + 1} – ${(page - 1) * limit + spaceTypesDetails.length}`
                : 0}{" "}
              of {totalResults}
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
        <TableSkeleton columns={5} rows={5} />
      ) : (
        <Table className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full">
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
            {spaceTypesDetails.length > 0 ? (
              spaceTypesDetails.map((space) => (
                <TableRow key={space._id}>
                  <TableCell>
                    <NavLink to={`/spaceType/${space?._id}/edit`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 mx-auto text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>
                  <TableCell>{space?.title}</TableCell>
                  <TableCell>{space.description}</TableCell>
                  <TableCell>{space?.los?.title}</TableCell>
                  <TableCell>{space.loadTime}</TableCell>
                  <TableCell>{space.unloadTime}</TableCell>
                  <TableCell>{space.createdAt}</TableCell>
                  <TableCell>
                    <StatusBadge action={space.isActive ? "active" : "inactive"} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={header.length} className="text-center py-4">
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

export default SpaceTypeList;
