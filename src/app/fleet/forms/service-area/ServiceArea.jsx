import {
  ChevronDownIcon,
  FunnelIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  StarIcon,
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
import { Dropdown, DropdownItem, DropdownMenu,DropdownButton } from 'components/dropdown';
import { Input, InputGroup } from 'components/input';

const ServiceArea = () => {
  const navigate = useNavigate()
  const header = ["Actions", "Name", "Zip Code", "Status"];

  const handleCreateService = () => {
    navigate("/service-area/add"); 
  };
  return (
    <>
        <div className="flex items-center justify-between pb-4">
            <h2 className="text-xl font-semibold text-gray-800">Service Area</h2>
            <Button onClick={handleCreateService}>Add Service Area</Button>
        </div>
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
                className="w-8 h-8 flex items-center justify-center border rounded"
                onClick={() => {/* your next page logic */}}
            >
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
            {[
              { name: "Sacramento", zip: "95843", status: "Active" },
              {
                name: "Santa Clara",
                zip: "95051, 94040, 95014, 94306, 95131, 95129",
                status: "Active",
              },
            ].map((row, idx) => (
              <TableRow key={idx}>
                <TableCell className="text-center align-middle">
                  <PencilSquareIcon className="size-5 mx-auto cursor-pointer" />
                </TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-gray-600">{row.zip}</TableCell>
                <TableCell className="text-center">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                    {row.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </>
  );
};

export default ServiceArea;
