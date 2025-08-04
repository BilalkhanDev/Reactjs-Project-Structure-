import {
  ChevronDownIcon,
  FunnelIcon,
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
import { NavLink } from "react-router-dom";
import { Dropdown, DropdownItem, DropdownMenu, DropdownButton } from 'components/dropdown';
import { Input, InputGroup } from 'components/input';
import TableNoData from "components/no-data-palceholders/NoTableData";
import { useNavigate } from "react-router-dom";

const LosList = () => {
  const navigate = useNavigate();
  const header = [
    "Name",
    "Description",
    "Created At",
    "Status",
    "Actions"
  ];

  const documents = [
    {
      _id: "1",
      name: "Document A",
      description: "This is Document A",
      createdAt: "2023-07-20",
      status: "Active",
    },
    {
      _id: "2",
      name: "Document B",
      description: "This is Document B",
      createdAt: "2023-06-15",
      status: "Inactive",
    }
  ];

  const handleCreateLos = () => {
    navigate("/los/add");
  };

  return (
    <>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
          <h2 className="text-xl font-semibold text-gray-800">Level of Service</h2>
          <Button onClick={handleCreateLos}>
            Add
          </Button>
        </div>
      </div>

      <div className="mb-4 mt-10 bg-gray-100 p-4 rounded-md">
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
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
              <Dropdown>
                <DropdownButton
                  outline
                  className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
                >
                  Status
                  <ChevronDownIcon className="ml-1 w-4 h-4" />
                </DropdownButton>
                <DropdownMenu>
                  <DropdownItem>Active</DropdownItem>
                  <DropdownItem>Inactive</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>

          <div className="flex justify-end items-center text-sm gap-2">
            <span className="text-gray-600">1 – {documents.length} of {documents.length}</span>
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

      <Table
        bleed
        className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full"
      >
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
          {documents.length > 0 ? (
            documents.map((doc) => (
              <TableRow key={doc._id}>
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.description}</TableCell>
                <TableCell>{doc.createdAt}</TableCell>
                <TableCell>{doc.status}</TableCell>
                <TableCell>
                  <NavLink to={`/los/${doc._id}/edit`}>
                    <PencilSquareIcon height={20} width={20} className="w-5 h-5 text-zinc-500 cursor-pointer" />
                  </NavLink>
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

export default LosList;