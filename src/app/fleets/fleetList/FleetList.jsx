import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/16/solid";
import { Heading } from "../../../components/heading";
import { Input, InputGroup } from "../../../components/input";
import { Button } from '../../../components/button'
import { Select } from "../../../components/select";
import FleetListTable from "./FleetListTable";
import { getFleets } from "../../../data";
import { useEffect, useState } from "react";

const FleetList = () => {
   const [fleets,setFleets] = useState([]);
  useEffect(() => {
    async function fetchData() {
    
      const data = await getFleets(); 
      setFleets(data);
    }
    fetchData();
  }, []);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-sm:w-full sm:flex-1">
          <Heading>Fleets List</Heading>
          <div className="mt-4 flex max-w-xl gap-4">
            <div className="flex-1">
              <InputGroup>
                <MagnifyingGlassIcon />
                <Input name="search" placeholder="Search Fleets…" />
              </InputGroup>
            </div>
            <div>
              <Select name="sort_by">
                <option value="name">Sort by name</option>
                <option value="date">Sort by date</option>
                <option value="status">Sort by status</option>
              </Select>
            </div>
          </div>
        </div>
        <Button>
          <PlusIcon className="size-5" />
          Create Fleet
        </Button>
      </div>
      <div className="mt-10">
        <FleetListTable fleets={fleets || []}/>
       </div>
    </>
  );
};
export default FleetList;
