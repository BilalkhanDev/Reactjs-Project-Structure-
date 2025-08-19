import { Button } from "components/button";
import FleetListTable from "./FleetListTable";
import { useNavigate } from "react-router-dom";

const FleetList = () => {
  const navigate = useNavigate();
  const handleCreateFleet = () => {
    navigate("/fleets/add"); 
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <h1 className="text-xl font-semibold">Fleets</h1>
        </div>

        <div className="relative">
          <Button
            onClick={handleCreateFleet}
          >
            Add
          </Button>
        </div>
      </div>
      <div>
        <FleetListTable />
      </div>
    </>
  );
};

export default FleetList;