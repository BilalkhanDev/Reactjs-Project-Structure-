// Import statements must be at the top
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";

// FleetListTable component to render the table
const FleetListTable = ({ inspections }) => {
  const header = ["Inspection ID", "Inspector", "Inspection Date", "Name", "Description"];

  return (
    <Table bleed className="[--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]">
      <TableHead>
        <TableRow>
          {header.map((item, index) => (
            <TableHeader key={index} className="text-left text-zinc-900 font-medium">
              {item}
            </TableHeader>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {inspections && inspections.length > 0 ? (
          inspections.map((item) => (
            <TableRow key={item._id}>
              <TableCell className="text-zinc-500">{item._id}</TableCell>
              <TableCell className="text-zinc-500">{item?.inspectedBy?.name || "-"}</TableCell>
              <TableCell className="text-zinc-500">
                {new Date(item.inspectionDate).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-zinc-500">{item.name || "-"}</TableCell>
              <TableCell className="text-zinc-500">{item.description || "-"}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={5} className="text-center text-zinc-400">
              No data found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};


// Inspection component to pass data to FleetListTable
const Inspection = () => {
  const inspections = [
    {
      _id: "68527e219d1119fb0126f06a",
      name: "Fleet Movement Form",
      description: "Routine vehicle movement check",
      fleetId: "66ba2c3f34ec68dde0c50805",
      inspectedBy: {
        userId: "685278ce8923ea4a1e90ccda",
        name: "Inspector Name",
        email: "inspector@example.com",
      },
      inspectionDate: "2025-06-18T10:00:00.000Z",
    },
    {
      _id: "68527e219d1119fb0126f06b",
      name: "Annual Maintenance",
      description: "Yearly full vehicle inspection",
      fleetId: "66ba2c3f34ec68dde0c50805",
      inspectedBy: {
        userId: "685278ce8923ea4a1e90ccdb",
        name: "Jane Doe",
        email: "jane@example.com",
      },
      inspectionDate: "2025-06-20T09:00:00.000Z",
    },
  ];

  return <FleetListTable inspections={inspections} />;
};

export default Inspection;

