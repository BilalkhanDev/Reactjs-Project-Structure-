import {
  ChevronDownIcon,
  FunnelIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  StarIcon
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
import { Checkbox, CheckboxField } from 'components/checkbox';
import { Input, InputGroup } from 'components/input';
import TableNoData from "components/no-data-palceholders/NoTableData";
import { useState } from "react";
const vendors = [
  {
    Name: "Alpha Auto Supplies",
    "Full Address": "123 Main Street, Springfield, IL 62701",
    Phone: "+1 (217) 555-0123",
    Website: "https:alphaautos.com",
    "Contact Name": "John Smith",
    "Contact Email": "john.smith@alphaautos.com",
    Rating: "4.5",
    Labels: ["Tires", "Maintenance"],
    "Archived At": null,
    Watchers: ["Alex", "Maria"]
  },
  {
    Name: "Speedy Fleet Services",
    "Full Address": "456 Elm Street, Chicago, IL 60601",
    Phone: "+1 (312) 555-0456",
    Website: "https:speedyfleet.com",
    "Contact Name": "Emily Davis",
    "Contact Email": "emily.davis@speedyfleet.com",
    Rating: "4.0",
    Labels: ["Engine", "Repair", "Fuel"],
    "Archived At": null,
    Watchers: ["Michael", "Sophie"]
  },
  {
    Name: "Prime Vehicle Parts",
    "Full Address": "789 Oak Avenue, Peoria, IL 61602",
    Phone: "+1 (309) 555-0789",
    Website: "https:primevehicleparts.com",
    "Contact Name": "Robert Johnson",
    "Contact Email": "robert.j@primevehicleparts.com",
    Rating: "4.8",
    Labels: ["Parts", "Oil", "Accessories"],
    "Archived At": "2025-06-15",
    Watchers: ["David", "Sarah", "Tom"]
  }
];

const Vendors = () => {
  const navigate = useNavigate()
  const header = [
    "",
    "Name",
    "Full Address",
    "Phone",
    "Website",
    "Contact Name",
    "Contact Email",
    "Rating",
    "Labels",
    "Archived At",
    "Watchers"
  ];
  const handleCreateVendor = () => {
    navigate("/vendors/add"); 
  };
  return (
    <>
        <div className="flex items-center justify-between pb-4">
            <h2 className="text-xl font-semibold text-gray-800">Vendors</h2>
            <Button onClick={handleCreateVendor}>Add Vendor</Button>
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
            <button className="hover:text-black">
              Charging
            </button>
            <button className="hover:text-black">
              Fuel
            </button>
            <button className="hover:text-black">
              Service
            </button>
            <button className="hover:text-black">
              Tools
            </button>
            <button className="hover:text-black">
              Archived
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
              {/* Classification */}
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Classification
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
              </Dropdown>

              {/* Contact name */}
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Contact Name
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
              </Dropdown>

              {/* Labels */}
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Labels
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
              </Dropdown>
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
      <Table
        bleed
        className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full"
      >
        <TableHead>
          <TableRow>
            <TableHeader className="first:pl-5">
              <CheckboxField>
                <Checkbox name="selectAll" />
              </CheckboxField>
            </TableHeader>
            {header.slice(1).map((item, index) => (
              <TableHeader key={index} className="text-left">
                {item}
              </TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
      {vendors.map((vendor, index) => (
        <TableRow key={index}>
          <TableCell className="first:pl-5">
            <CheckboxField>
              <Checkbox />
            </CheckboxField>
          </TableCell>
          <TableCell className="flex items-center gap-2">
            {vendor.Name}
          </TableCell>
          <TableCell>{vendor["Full Address"]}</TableCell>
          <TableCell>{vendor.Phone}</TableCell>
          <TableCell>
            <a
              href={vendor.Website}
              className="text-blue-600 underline"
            >
              {vendor.Website}
            </a>
          </TableCell>
          <TableCell>{vendor["Contact Name"]}</TableCell>
          <TableCell>{vendor["Contact Email"]}</TableCell>
          <TableCell  className="flex items-center gap-1">{vendor.Rating}
            <StarIcon  className="size-4 text-yellow-500"/>
            <StarIcon  className="size-4 text-yellow-500"/>
            <StarIcon  className="size-4 text-yellow-500"/>
          </TableCell>
          <TableCell>{vendor.Labels.join(", ")}</TableCell>
          <TableCell>{vendor["Archived At"] || "-"}</TableCell>
          <TableCell>{vendor.Watchers.join(", ")}</TableCell>
        </TableRow>
      ))}
    </TableBody>
      </Table>
    </>
  );
};

export default Vendors;
