import {
  ChevronDownIcon,
  FunnelIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon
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
import { NavLink } from "react-router-dom";
import { Dropdown, DropdownItem, DropdownMenu,DropdownButton } from 'components/dropdown';
import { Checkbox, CheckboxField } from 'components/checkbox';
import { Input, InputGroup } from 'components/input';
import TableNoData from "components/no-data-palceholders/NoTableData";
import { useState } from "react";

const Document = () => {
  const header = [
    "",
    "File Name",
    "File Size",
    "Location",
    "Auto-Delete",
    "Attached To",
    "Labels",
  ];

  const [statusFilter, setStatusFilter] = useState();

  const documents = [
    {
      _id: "1",
      fileName: "V-380.pdf",
      fileType: "pdf",
      fileSize: "64.5 KB",
      location: { name: "Work Order #29", link: "#" },
      autoDelete: "—",
      attachedTo: "—",
      labels: []
    },
    {
      _id: "2",
      fileName: "5c66ad21-892a-4006-8492-c85296195b29.jpg",
      fileType: "image",
      fileSize: "46.1 KB",
      location: { name: "Issue #42: [Inspection]: Tire - FVJ", link: "#" },
      autoDelete: "—",
      attachedTo: "—",
      labels: []
    },
    {
      _id: "3",
      fileName: "unnamed document.pdf",
      fileType: "pdf",
      fileSize: "47.3 KB",
      location: { name: "Work Order #9", link: "#" },
      autoDelete: "—",
      attachedTo: "—",
      labels: []
    },
  ];

  return (
    <>
      {/* Top Filters and Tabs */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
          <h2 className="text-xl font-semibold text-gray-800">Documents</h2>
          <Button>
            Upload Document
          </Button>
        </div>
      </div>
      <div className="mb-4 mt-10 bg-gray-100 p-4 rounded-md">
        {/* Tabs */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex gap-4 text-sm font-medium text-gray-600">
            <button className="border-b-2 border-black pb-1 text-black">
              All Documents
            </button>
            <button className="hover:text-black">
              America West Transportation LLC
            </button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          {/* Left controls */}
          <div className="flex gap-2 flex-wrap items-center">
            <InputGroup className="w-80">
              <MagnifyingGlassIcon />
              <Input
                name="search"
                placeholder="Search documents…"
                aria-label="Search"
              />
            </InputGroup>

            <div className="flex gap-2 flex-wrap bg-[#f3f4f6] p-2 rounded-md">
              {/* File Type Dropdown */}
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Document File Type
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
                <DropdownMenu>
                  <DropdownItem>PDF</DropdownItem>
                  <DropdownItem>Image</DropdownItem>
                  <DropdownItem>DOCX</DropdownItem>
                </DropdownMenu>
              </Dropdown>

              {/* Location Type Dropdown */}
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Document Location Type
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
                <DropdownMenu>
                  <DropdownItem>Work Order</DropdownItem>
                  <DropdownItem>Inspection</DropdownItem>
                </DropdownMenu>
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
            <span className="text-gray-600">
              1 – {documents.length} of {documents.length}
            </span>
            <button
              className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50"
              disabled
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center border rounded">
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Documents Table */}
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
          {documents.length > 0 ? (
            documents.map((doc) => (
              <TableRow key={doc._id}>
                <TableCell className="first:pl-5">
                  <CheckboxField>
                    <Checkbox name="documentSelect" value={doc._id} />
                  </CheckboxField>
                </TableCell>
                <TableCell className="flex items-center gap-2">
                  {doc.fileType === "pdf" ? (
                    <span className="text-red-500">📄</span>
                  ) : (
                    <span className="text-purple-500">🖼️</span>
                  )}
                  {doc.fileName}
                </TableCell>
                <TableCell>{doc.fileSize}</TableCell>
                <TableCell>
                  <NavLink
                    to={doc.location.link}
                    className="text-green-700 underline"
                  >
                    {doc.location.name}
                  </NavLink>
                </TableCell>
                <TableCell>{doc.autoDelete}</TableCell>
                <TableCell>{doc.attachedTo}</TableCell>
                <TableCell>
                  {doc.labels.length === 0 ? (
                    "—"
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {doc.labels.map((label, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  )}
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
    </>
  );
};

export default Document;
