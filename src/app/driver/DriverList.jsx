import { Heading } from "components/heading";
import { Button } from "components/button";
import DriverListTable from "./DriverListTable";
import { useNavigate } from "react-router-dom";
import driverService from "./service/driver.service";
import { useEffect,useState } from "react";

const DriverList = () => {
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);


   useEffect(() => {
    fetchDrivers(setDrivers, setLoading);
  }, []);

const fetchDrivers = async (setDrivers, setLoading) => {
  try {
    const data = await driverService.getAllDrivers();
    setDrivers(data);
  } catch (error) {
    console.error("Failed to fetch drivers", error);
  } finally {
    setLoading(false);
  }
};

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
        <DriverListTable drivers={drivers} loading={loading} />
      </div>
    </>
  );
};

export default DriverList;
