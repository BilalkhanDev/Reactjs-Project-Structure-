import { Heading } from "components/heading";
import { Button } from "components/button";
import { useNavigate } from "react-router-dom";
import { useEffect,useState } from "react";
import RolesListTable from "./rolesListTable";
import roleService from "./service/roles.service";


const RolesList = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);


   useEffect(() => {
    fetchVendors(setRoles, setLoading);
  }, []);

const fetchVendors = async (setRoles, setLoading) => {
  try {
    const data = await roleService.getAllRoles();
    setRoles(data);
  } catch (error) {
    console.error("Failed to fetch vendors", error);
  } finally {
    setLoading(false);
  }
};

  const handleCreateRole = () => {
    navigate("/roles/add");
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-sm:w-full sm:flex-1">
          <h1 className="text-lg font-semibold">Roles</h1>
        </div>
        <div className="relative">
          <Button onClick={handleCreateRole}>
            Add
          </Button>
        </div>
      </div>

      <div>
        <RolesListTable roles={roles} />
      </div>
    </>
  );
};

export default RolesList;
