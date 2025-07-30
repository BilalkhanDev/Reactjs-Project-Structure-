import { Heading } from "components/heading";
import { Button } from "components/button";
import DriverListTable from "./DriverListTable";
import { useNavigate } from "react-router-dom";

// Dummy Data
const dummyDrivers = [
  {
    _id: "driver1",
    name: "Ahmad Khan",
    contactNumber: "03123456789",
    status: "Active",
    serviceArea: "ALC",
    createAt: "2024-07-25"
  },
  {
    _id: "driver2",
    name: "Sara Malik",
    contactNumber: "03219876543",
    status: "Inactive",
    serviceArea: "Downtown",
    createAt: "2024-06-20"
  },
  {
    _id: "driver3",
    name: "Bilal Ahmed",
    contactNumber: "03001234567",
    status: "Active",
    serviceArea: "North Zone",
    createAt: "2024-05-15"
  }
];


const DriverList = () => {
  const navigate = useNavigate();

  const handleCreateDriver = () => {
    navigate("/drivers/add");
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <Heading>Drivers</Heading>
        </div>
        <div className="relative">
          <Button onClick={handleCreateDriver}>
            Add
          </Button>
        </div>
      </div>

      <div className="mt-10">
        {dummyDrivers.length > 0 ? (
          <DriverListTable drivers={dummyDrivers} />
        ) : (
          <div>No Drivers Found</div>
        )}
      </div>
    </>
  );
};

export default DriverList;
