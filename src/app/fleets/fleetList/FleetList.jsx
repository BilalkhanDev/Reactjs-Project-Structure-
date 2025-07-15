import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/16/solid";
import { Heading } from "../../../components/heading";
import { Input, InputGroup } from "../../../components/input";
import { Button } from "../../../components/button";
import { Select } from "../../../components/select";
import FleetListTable from "./FleetListTable";
import { useEffect, useState, useMemo } from "react";
import FleetService from "../../../services/fleetService";
import TableNoData from "../../common/noData";
import TableSkeleton from "../../common/tableSkelton";
import FleetInformation from "../fleetForms/basicDetails/fleetInfo"; 



const FleetList = () => {
  const [isCreating, setIsCreating] = useState(false);

  const [fleets, setFleets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");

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
      setIsCreating(true);
    };
  return (
  <>
    {isCreating ? (
        <div>
          <div className="mb-4">
            <button className="text-[12px]" onClick={() => setIsCreating(false)}>
              ← Back to Fleet List
            </button>
          </div>
          <FleetInformation onSuccess={() => setIsCreating(false)} />
        </div>
      ) : (
      <>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Fleets</Heading>
            <div className="mt-4 flex max-w-xl gap-4">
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
            </div>
          </div>

          <Button onClick={handleCreateFleet}>
            <PlusIcon className="size-5" />
            Create
          </Button>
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
    )}
  </>
);

};

export default FleetList;
