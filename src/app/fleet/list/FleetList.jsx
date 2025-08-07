import { MagnifyingGlassIcon, PlusIcon,ChevronDownIcon,} from "@heroicons/react/16/solid";
import { Heading } from "components/heading";
import { Input, InputGroup } from "components/input";
import { Button } from "components/button";
import { Select } from "components/select";
import FleetListTable from "./FleetListTable";
import { useEffect, useState, useMemo } from "react";

import { useNavigate } from "react-router-dom";


import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "components/dropdown";
import fleetService from "../service/fleet.service";
import TableSkeleton from "../../../theme/components/skeltons/tableSkelton";
import NoTableData from "../../../theme/components/no-data-palceholders/NoTableData";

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
        const data = await fleetService.getFleets();
        console.log(data)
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
    if (!fleets?.results || fleets.results.length === 0) return [];

  let filtered = [...fleets.results];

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

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <Heading>Fleets</Heading>
        </div>

        <div className="relative">
          <Button
            onClick={handleCreateFleet}
          >
            Add
          </Button>
        </div>
      </div>
      <div className="mt-10">
        {loading ? (
          <TableSkeleton columns={5} rows={6} />
        ) : filteredAndSortedFleets?.length > 0 ? (
          <FleetListTable fleets={{ results: filteredAndSortedFleets, total: filteredAndSortedFleets.length }} />
        ) : (
          <NoTableData />
        )}
      </div>
    </>
  );
};

export default FleetList;