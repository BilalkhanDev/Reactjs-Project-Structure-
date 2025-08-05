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
import { useEffect,useState,useRef} from "react";
import fundingSourceService from "./service/fs.service";
import TableSkeleton from "components/skeltons/tableSkelton";
import { StatusBadge } from "../../theme/components/badges/statusBadge";

const FSList = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState();
  const [fsDetails, setfsDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchDetails = useRef(false);
  const header = [
    "Name",
    "Address",
    "Contact No.",
    "Phone No",
    "Status",
    "Actions"
  ];

   const filteredFundingSource = statusFilter
    ? fsDetails.filter((space) =>
        statusFilter.toLowerCase() === "active"
          ? space.isActive
          : !space.isActive
      )
    : fsDetails;

  useEffect(() => {
    if (fetchDetails.current) return;
    fetchDetails.current = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        const resp = await fundingSourceService.getFundingSourec();
        setfsDetails(resp?.results || []);
      } catch (error) {
        console.error("Failed to fetch LOS data", error);
        setfsDetails([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCreateFundingSource = () => {
    navigate("/fundingSource/add");
  };

  return (
    <>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Funding Source
          </h2>
          <Button onClick={handleCreateFundingSource}>Add</Button>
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
                  <DropdownItem onClick={() => setStatusFilter("InActive")}>
                    Inactive
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>

          <div className="flex justify-end items-center text-sm gap-2">
            <span className="text-gray-600">
              1 – {filteredFundingSource.length} of{" "}
              {filteredFundingSource.length}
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
                <TableHeader key={index} className="text-left">
                  {item}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredFundingSource.length > 0 ? (
              filteredFundingSource.map((fs) => (
                <TableRow key={fs._id}>
                  <TableCell>{fs.title}</TableCell>
                  <TableCell>{fs?.address?.name}</TableCell>
                  <TableCell>{fs.contactNumber}</TableCell>
                  <TableCell>{fs.phoneNumber}</TableCell>
                  <TableCell>
                    <StatusBadge
                      action={fs.isActive ? "active" : "inactive"}
                    />
                  </TableCell>
                  <TableCell>
                    <NavLink to={`/fundingSource/${fs._id}/edit`}>
                      <PencilSquareIcon
                        height={20}
                        width={20}
                        className="w-5 h-5 text-zinc-500 cursor-pointer"
                      />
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
      )}
    </>
  );
};

export default FSList;
