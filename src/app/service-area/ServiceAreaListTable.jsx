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

  const onHandleEdit = (id) => {
      navigate(`/service-area/edit/${id}`);
  };
  
  const filteredServiceArea = serviceAreas.filter((item) => {
    if (!statusFilter) return true;
    const status = item.isActive ? "active" : "inactive";
    return status === statusFilter.toLowerCase();
  });
  
  return (
    <>
        
      {/* Top Filters and Tabs */}
      <div className="mb-4 bg-gray-100 p-4 rounded-md">
        {/* Tabs */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex gap-4 text-sm font-medium text-gray-600">
            <button className="border-b-2 border-black pb-1 text-black">
              All
            </button>
            <button className="hover:text-black">
              Asset
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex gap-2 flex-wrap items-center">
            <InputGroup className="w-80">
              <MagnifyingGlassIcon />
              <Input
                name="search"
                placeholder="Search "
                aria-label="Search"
              />
            </InputGroup>
            {/* Asset Status */}
              <div className="relative">
                <Dropdown>
                  <DropdownButton
                    outline
                    className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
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
            <div className="flex gap-2 flex-wrap bg-[#f3f4f6] p-2 rounded-md">
              {/* Filters Button */}
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  <FunnelIcon className="w-4 h-4 mr-1" />
                  Filters
                </DropdownButton>
                <DropdownMenu>
                  <DropdownItem>Custom Filter A</DropdownItem>
                  <DropdownItem>Custom Filter B</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>

          {/* Right controls */}
            <div className="flex justify-end items-center text-sm gap-2">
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
            filteredServiceArea.map((item, idx) => (
              <TableRow key={idx}>
                <TableCell className="text-center align-middle">
                  <PencilSquareIcon
                    onClick={() => onHandleEdit(item._id)}
                    className="size-5 mx-auto cursor-pointer"
                  />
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