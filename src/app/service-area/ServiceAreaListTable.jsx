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
import { useState, useEffect } from "react";
import serviceAreaService from "./service/serviceArea.service";

const ServiceAreaListTable = () => {
  const [statusFilter, setStatusFilter] = useState();
  const navigate = useNavigate();
  const [serviceAreas, setServiceAreas] = useState([]);

  const header = ["Actions", "Name", "Description", "Zip Code", "Status"];

  useEffect(() => {
    fetchServiceAreas();
  }, []);

  const fetchServiceAreas = async () => {
    try {
      const resp = await serviceAreaService.getAllServiceAreas();
      setServiceAreas(resp?.results || []);
      console.log("res",resp,resp)
    } catch (error) {
      console.error("Error fetching service areas:", error);
    }
  };
  
  const filteredServiceArea = serviceAreas.filter((item) => {
    if (!statusFilter) return true;
    const status = item.isActive ? "active" : "inactive";
    return status === statusFilter.toLowerCase();
  });
  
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
            <span className="text-gray-600">1 – 100 of 150</span>

            <button
                className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
                disabled
            >
                <ChevronLeftIcon className="size-4"/>
            </button>
            <button
                className="w-8 h-8 flex items-center justify-center border rounded">
                <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>
        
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
          {filteredServiceArea.length > 0 ? (
            filteredServiceArea.map((item) => (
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
    </>
  );
};

export default ServiceAreaListTable;