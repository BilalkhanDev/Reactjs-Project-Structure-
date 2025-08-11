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
import { Button } from "components/button";
import { NavLink, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem, DropdownMenu, DropdownButton } from 'components/dropdown';
import { Input, InputGroup } from 'components/input';
import TableNoData from "components/no-data-palceholders/NoTableData";
import TableSkeleton from "components/skeltons/tableSkelton";
import { StatusBadge } from "../../theme/components/badges/statusBadge";
import { useEffect, useState, useRef } from "react";
import fundingSourceService from "./service/fs.service";
import { Heading } from "components/heading";

const FSList = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [fsDetails, setFsDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const limit = 10;
  const lastQueryRef = useRef({});

  const header = [
    "Actions",
    "Name",
    "Address",
    "Contact No.",
    "Phone No",
    "Status",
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
      const resp = await fundingSourceService.getFundingSourec(query);
      setFsDetails(resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch Funding Source data", error);
      setFsDetails([]);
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

  const handleCreateFundingSource = () => {
    navigate("/fundingSource/add");
  };

  const handleStatusFilterChange = (status) => {
    setPage(1);
    setStatusFilter(status);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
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
          <h1 className="text-xl font-semibold">Funding Sources</h1>
        </div>
        <div className="relative">
          <Button onClick={handleCreateFundingSource}>Add</Button>
        </div>
      </div>

      <div className="mb-4 rounded-md bg-white mt-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            {/* Search */}
            <InputGroup className="w-72">
              <MagnifyingGlassIcon className="text-gray-400" />
              <Input
                name="search"
                placeholder="Search"
                aria-label="Search"
                className="placeholder:text-gray-400"
                value={searchTerm}
                onChange={handleSearchChange}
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

          {/* Pagination */}
          <div className="flex justify-end items-center text-sm gap-2">
            <span className="text-gray-600">
              {fsDetails.length > 0
                ? `${(page - 1) * limit + 1} – ${(page - 1) * limit + fsDetails.length}`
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
            {fsDetails.length > 0 ? (
              fsDetails.map((fs) => (
                <TableRow key={fs._id}>
                  <TableCell>
                    <NavLink to={`/fundingSource/${fs._id}/edit`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 mx-auto text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>
                  <TableCell>{fs.title}</TableCell>
                  <TableCell>{fs?.address?.name}</TableCell>
                  <TableCell>{fs.contactNumber}</TableCell>
                  <TableCell>{fs.phoneNumber}</TableCell>
                  <TableCell>
                    <StatusBadge action={fs.isActive ? "active" : "inactive"} />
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
export default FSList;
