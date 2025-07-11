


import React, { useEffect, useState } from "react";
import FleetService from "../../../services/fleetService";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";

const Inspection = () => {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInspections() {
      try {
        const data = await FleetService.getAllInspections();
  console.log("data",data)

        setInspections(data || []);
      } catch (error) {
        console.error("Error fetching inspections:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchInspections();
  }, []);

  const header = [
    "Inspection ID",
    "Inspector",
    "Inspection Date",
    "Name",
    "Description",
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      {loading ? (
        <p className="text-center text-zinc-500">Loading...</p>
      ) : (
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
            {inspections && inspections.length > 0 ? (
              inspections.map((item) => (
                <TableRow key={item._id}>
                  <TableCell className="text-zinc-500">{item._id}</TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectedBy?.name || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item.inspectionDate
                      ? new Date(item.inspectionDate).toLocaleDateString()
                      : "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item.name || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item.description || "-"}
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
      )}
    </div>
  );
};

export default Inspection;
