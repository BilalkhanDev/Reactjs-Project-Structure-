import { Heading } from "components/heading";
import { Button } from "components/button";
import { useNavigate } from "react-router-dom";
import { useEffect,useState } from "react";
import vendorService from "./service/vendor.service";
import VendorsListTable from "./VendorsListTable";


const VendorsList = () => {
  const navigate = useNavigate();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);


   useEffect(() => {
    fetchVendors(setVendors, setLoading);
  }, []);

const fetchVendors = async (setVendors, setLoading) => {
  try {
    const data = await vendorService.getAllVendors();
    setVendors(data);
  } catch (error) {
    console.error("Failed to fetch vendors", error);
  } finally {
    setLoading(false);
  }
};

  const handleCreateVendor = () => {
    navigate("/vendors/add");
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <h1 className="text-lg font-semibold">Vendors</h1>
        </div>
        <div className="relative">
          <Button onClick={handleCreateVendor}>
            Add
          </Button>
        </div>
      </div>

      <div>
        <VendorsListTable vendors={vendors} loading={loading} />
      </div>
    </>
  );
};

export default VendorsList;
