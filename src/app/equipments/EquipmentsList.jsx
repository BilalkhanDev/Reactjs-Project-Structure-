import {
  ChevronDownIcon,
  FunnelIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  StarIcon,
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
import { useNavigate } from "react-router";
import { Heading } from "components/heading";
import EquipmentsListTable from "./EquipmentsListTable";

const EquipmentsList = () => {
  const navigate = useNavigate()

  const handleCreateService = () => {
    navigate("/equipments/add"); 
  };
  return (
    <>
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <h1 className="text-xl font-semibold">Equipments</h1>
        </div>
        <div className="relative">
          <Button onClick={handleCreateService}>
            Add
          </Button>
        </div>
      </div>

      <div>
        <EquipmentsListTable />
      </div>
    </>
  );
};

export default EquipmentsList;
