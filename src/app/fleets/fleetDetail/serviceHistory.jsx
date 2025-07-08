// serviceHistory.js
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";

const ServiceListTable = ({ serviceHistory }) => {
  const header = [ "Service Id", "Odometer","Vendor", "Start Date", "Completion Date"];

  return (
    <Table bleed className="[--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]">
      <TableHead>
        <TableRow>
          {header.map((item, index) => (
            <TableHeader
              key={index}
              className="text-left text-zinc-900 font-medium"
            >
              {item}
            </TableHeader>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {serviceHistory && serviceHistory.length > 0 ? (
          serviceHistory.map((item) => (
            <TableRow>
              <TableCell className="text-zinc-500">{item._id || "-"}</TableCell>
              <TableCell className="text-zinc-500">
                {item.odometer || "-"}
              </TableCell>
              <TableCell className="text-zinc-500">
                {item.vendor || "-"}
              </TableCell>
              <TableCell className="text-zinc-500">
                {new Date(item.startDate).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-zinc-500">
                {new Date(item.completionDate).toLocaleDateString()}
              </TableCell>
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

const ServiceHistory = ({ serviceHistory }) => {
  return <ServiceListTable serviceHistory={serviceHistory} />;
};

export default ServiceHistory;
