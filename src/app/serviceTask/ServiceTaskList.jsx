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

const ServiceTaskList = () => {
  const header = [
    "",
    " Name",
    "Description",
    "Service Entries",
    "Service Reminders",
    "Service Programs",
    "Work Orders",
    "Default Reason for Repair code",
    "Default Category Code",
    "Default System Code",
    "Default Assembly Code"
  ];


  const documents = [
  {
    _id: "1",
    name: "Oil Change",
    description: "Routine engine oil change",
    serviceEntries: 5,
    serviceReminders: 2,
    servicePrograms: 1,
    workOrders: 3,
    defaultReason: "R001",
    defaultCategory: "C001",
    defaultSystem: "S001",
    defaultAssembly: "A001",
  },
  {
    _id: "2",
    name: "Tire Rotation",
    description: "Rotate tires for even wear",
    serviceEntries: 10,
    serviceReminders: 4,
    servicePrograms: 2,
    workOrders: 7,
    defaultReason: "R002",
    defaultCategory: "C002",
    defaultSystem: "S002",
    defaultAssembly: "A002",
  },
];


  return (
    <>
      {/* Top Filters and Tabs */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
          <h2 className="text-xl font-semibold text-gray-800">Service Tasks</h2>
          <Button>
            Add Service Task
          </Button>
        </div>
      </div>
      <div className="mb-4 mt-10 bg-gray-100 p-4 rounded-md">
        {/* Tabs */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex gap-4 text-sm font-medium text-gray-600">
            <button className="border-b-2 border-black pb-1 text-black">
              Active
            </button>
            <button className="hover:text-black">
              Archived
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
                placeholder="Search..."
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
                  Service Task  Type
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
                  Default Category Code
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
                <DropdownMenu>
                  <DropdownItem>Work Order</DropdownItem>
                  <DropdownItem>Inspection</DropdownItem>
                </DropdownMenu>
              </Dropdown>
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Default System Code
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
                <DropdownMenu>
                  <DropdownItem>Work Order</DropdownItem>
                  <DropdownItem>Inspection</DropdownItem>
                </DropdownMenu>
              </Dropdown>
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Has Service Reminder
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
     <Table bleed className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full">
        <TableHead>
          <TableRow>
            {header.map((item, index) => (
              <TableHeader key={index} className="text-left first:pl-5">
                {index === 0 ? (
                  <CheckboxField>
                    <Checkbox name="selectAll" />
                  </CheckboxField>
                ) : (
                  item
                )}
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
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.description}</TableCell>
                <TableCell>{doc.serviceEntries}</TableCell>
                <TableCell>{doc.serviceReminders}</TableCell>
                <TableCell>{doc.servicePrograms}</TableCell>
                <TableCell>{doc.workOrders}</TableCell>
                <TableCell>{doc.defaultReason}</TableCell>
                <TableCell>{doc.defaultCategory}</TableCell>
                <TableCell>{doc.defaultSystem}</TableCell>
                <TableCell>{doc.defaultAssembly}</TableCell>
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

export default ServiceTaskList;
