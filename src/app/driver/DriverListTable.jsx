import {
  EyeIcon,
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
import { NavLink } from "react-router-dom";
import { Checkbox, CheckboxField } from 'components/checkbox';
import { Input, InputGroup } from 'components/input';
import { StatusBadge } from "components/badges/StatusBadge";
import { PencilSquareIcon } from "@heroicons/react/24/outline";

const DriverListTable = ({ drivers }) => {
  const header = [

    "Name",
    "Contact No.",
    "Service Area(s)",
    "Created At",
    "Status",
    "Action"
  ];

  return (
    <>
      {/* Filters Row */}
      <div className="mb-4 bg-gray-100 p-4 rounded-md">
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex gap-2 flex-wrap items-center">
            <InputGroup>
              <MagnifyingGlassIcon />
              <Input name="search" placeholder="Search&hellip;" aria-label="Search" />
            </InputGroup>
          </div>
          <div className="flex justify-end items-center text-sm gap-2">
            <span className="text-gray-600">1 – {drivers.length} of {drivers.length}</span>
            <button className="w-8 h-8 flex items-center justify-center border rounded disabled:opacity-50" disabled>
              <ChevronLeftIcon className="size-4"/>
            </button>
            <button className="w-8 h-8 flex items-center justify-center border rounded">
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <Table bleed className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full">
        <TableHead>
          <TableRow>
            {header.map((item, index) => (
              <TableHeader key={index} className="text-left">
                {item}
              </TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {drivers.map((driver) => (
            <TableRow key={driver._id}>
              {/* Name with Image */}
              <TableCell>{driver.name}</TableCell>
              <TableCell>{driver.contactNumber}</TableCell>
              <TableCell>{driver.serviceArea}</TableCell>
              <TableCell>{driver.createAt}</TableCell>
              <TableCell>
                <StatusBadge action={driver.status} />
              </TableCell>
              <TableCell>
                {/* <NavLink to={`/drivers/${driver._id}`}>
                  <EyeIcon className="cursor-pointer size-5" />
                </NavLink> */}
                <NavLink to={`/drivers/add/${driver._id}`}>
                    <PencilSquareIcon height={30} width={30} className="w-5 h-5 text-zinc-500 cursor-pointer"/>
                  </NavLink>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default DriverListTable;

