import { MagnifyingGlassIcon, PlusIcon,ChevronDownIcon,} from "@heroicons/react/16/solid";
import { Heading } from "../../../components/heading";
import { Input, InputGroup } from "../../../components/input";
import { Button } from "../../../components/button";
import { Select } from "../../../components/select";
import FleetListTable from "./FleetListTable";
import { useEffect, useState, useMemo } from "react";
import FleetService from "../../../services/fleetService";
import TableNoData from "../../common/noData";
import TableSkeleton from "../../common/tableSkelton";
import { useNavigate } from "react-router-dom";
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "../../../components/dropdown";

const FleetList = () => {
  const [fleets, setFleets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const data = await FleetService.getFleets();
        setFleets(data || []);
      } catch (err) {
        console.error("Failed to fetch fleets:", err);
        setFleets([]);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredAndSortedFleets = useMemo(() => {
    if (!fleets || fleets.length === 0) return [];

    let filtered = [...fleets];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (fleet) =>
          fleet?.losDetails?.title?.toLowerCase().includes(query) ||
          fleet?.vin?.toLowerCase().includes(query) ||
          fleet?.driverCarModel?.toLowerCase().includes(query)
      );
    }

    switch (sortBy) {
      case "name":
        filtered.sort((a, b) =>
          (a?.losDetails?.title || "").localeCompare(b?.losDetails?.title || "")
        );
        break;
      case "date":
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "status":
        filtered.sort((a, b) =>
          (a?.status || "").localeCompare(b?.status || "")
        );
        break;
      default:
        break;
    }

    return filtered;
  }, [fleets, searchQuery, sortBy]);

  const handleCreateFleet = () => {
    navigate("/fleets/add"); 
  };
  const handleCreateService = () => {
    navigate("/fleet/:fleetId/add-service"); 
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <Heading>Fleets</Heading>
          {/* <div className="mt-4 flex max-w-xl gap-4">
            <div className="flex-1">
              <InputGroup>
                <MagnifyingGlassIcon />
                <Input
                  name="search"
                  placeholder="Search Fleets…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </InputGroup>
            </div>
            <div>
              <Select
                name="sort_by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by name</option>
                <option value="date">Sort by date</option>
                <option value="status">Sort by status</option>
              </Select>
            </div>
          </div> */}
        </div>

        <div className="relative">
          <Dropdown>
            <DropdownButton
              outline
              className="rounded-full bg-gray-100 text-gray-700 px-4 py-1 text-sm hover:bg-gray-200"
            >
              Create
              <ChevronDownIcon className="ml-1 w-4 h-4" />
            </DropdownButton>
            <DropdownMenu anchor="bottom end">
              <DropdownItem
                onClick={handleCreateFleet}
                className="flex items-center gap-2 cursor-pointer"
              >
                <PlusIcon className="size-4 text-gray-600" />
                <span>Create Fleet</span>
              </DropdownItem>
              <DropdownItem
                onClick={handleCreateService}
                className="flex items-center gap-2 cursor-pointer"
              >
                <PlusIcon className="size-4 text-gray-600" />
                <span>Create Service</span>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      <div className="mt-10">
        {loading ? (
          <TableSkeleton columns={5} rows={6} />
        ) : filteredAndSortedFleets?.length > 0 ? (
          <FleetListTable fleets={filteredAndSortedFleets} />
        ) : (
          <TableNoData />
        )}
      </div>
    </>
  );
};

export default FleetList;
