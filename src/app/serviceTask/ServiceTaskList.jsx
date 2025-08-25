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
import { Button } from "components/button";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownButton,
} from "components/dropdown";
import { Input, InputGroup } from "components/input";
import TableNoData from "components/no-data-palceholders/NoTableData";
import Pagination from "../common/Pagination";
import TableSkeleton from "../../theme/components/skeltons/tableSkelton";
import { StatusBadge } from "../../theme/components/badges/statusBadge";
import { useState, useEffect, useRef } from "react";
import ServiceTaskService from "./service/serviceTask.service";

const ServiceTaskList = () => {
  const [statusFilter, setStatusFilter] = useState("");
  const [serviceTasks, setServiceTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const limit = 10;
  const navigate = useNavigate();
  const lastQueryRef = useRef({});

  const header = [
    "Actions",
    "Title",
    "Id",
    "Categories",
    "Reason",
    "Description",
    "Status",
    "Created At",
    "Updated At",
  ];

  // ✅ Fetch Data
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
      const resp = await ServiceTaskService.getServiceTask(query);

      // ✅ ServiceTask API returns array directly, not in results
      setServiceTasks(Array.isArray(resp) ? resp : resp?.results || []);
      setTotalResults(resp?.totalResults || 0);
    } catch (error) {
      console.error("Failed to fetch service tasks", error);
      setServiceTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // 📡 fetch on page / status change
  useEffect(() => {
    fetchData(page, statusFilter, searchTerm);
  }, [page, statusFilter]);

  // 🔎 debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      fetchData(1, statusFilter, searchTerm);
      setPage(1);
    }, 600);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleCreateTask = () => {
    navigate("/service/add");
  };

  const handleStatusFilterChange = (status) => {
    setPage(1);
    setStatusFilter(status);
  };

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-sm:w-full sm:flex-1">
          <h1 className="text-xl font-semibold">Service Tasks</h1>
        </div>
        <div className="relative">
          <Button onClick={handleCreateTask}>Add</Button>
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
                <DropdownItem
                  onClick={() => handleStatusFilterChange("Active")}
                >
                  Active
                </DropdownItem>
                <DropdownItem
                  onClick={() => handleStatusFilterChange("InActive")}
                >
                  Inactive
                </DropdownItem>
                <DropdownItem onClick={() => handleStatusFilterChange("")}>
                  All
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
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

      {/* Table */}
      {loading ? (
        <TableSkeleton columns={header.length} rows={5} />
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
            {serviceTasks.length > 0 ? (
              serviceTasks.map((task) => (
                <TableRow key={task._id}>
                  <TableCell>
                    <NavLink to={`/service/edit/${task._id}`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 mx-auto text-zinc-500 cursor-pointer"
                      />
                    </NavLink>
                  </TableCell>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>{task._id}</TableCell>
                  <TableCell>
                    {[
                      task?.maintanceCategories?.categoryCode,
                      task?.maintanceCategories?.systemCode,
                      task?.maintanceCategories?.assemblyCode,
                    ]
                      .filter(Boolean)
                      .join(" / ") || "N/A"}
                  </TableCell>
                  <TableCell>{task?.maintanceCategories?.reasonToRepair}</TableCell>
                  <TableCell>{task.description}</TableCell>
                  <TableCell className="text-center">
                    <StatusBadge
                      action={task.isActive ? "active" : "inactive"}
                    />
                  </TableCell>
                  <TableCell>
                    {task.createdAt
                      ? new Date(task.createdAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                  <TableCell>
                    {task.updatedAt
                      ? new Date(task.updatedAt).toLocaleDateString()
                      : "—"}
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

export default ServiceTaskList;
