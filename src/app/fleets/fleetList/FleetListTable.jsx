import {
  EyeDropperIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/16/solid";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";
import { StatusBadge, toSentenceCase } from "../../common/extras";
import { NavLink } from "react-router-dom";

const FleetListTable = ({ fleets }) => {
  const header = [
    "Name",
    "Vin",
    "Body Type",
    "Model",
    "Source",
    "Status",
    "Actions",
  ];
  return (
    <Table bleed className="[--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]">
      <TableHead>
        <TableRow>
          {header.map((item, index) => (
            <TableHeader key={index} className="text-left">
              {item}
            </TableHeader>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {fleets &&
          fleets?.length > 0 &&
          fleets?.map((fleet) => (
            <TableRow key={fleet.handle}>
              <TableCell className="font-medium">
                {fleet?.losDetails?.title || ""}
              </TableCell>
              <TableCell>{fleet?.vin || ""}</TableCell>
              <TableCell>{toSentenceCase(fleet?.bodyType) || ""}</TableCell>
              <TableCell>
                {toSentenceCase(fleet?.driverCarModel) || ""}
              </TableCell>
              <TableCell>{toSentenceCase(fleet?.source) || ""}</TableCell>
              <TableCell className="text-zinc-500">
                {" "}
                <StatusBadge action={fleet?.status} />
              </TableCell>
              <TableCell className="flex items-center justify-start ">
                <NavLink to={`/fleets/${fleet?._id}`}>
                  <EyeIcon height={30} width={30} className="cursor-pointer" />
                </NavLink>
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};
export default FleetListTable;
