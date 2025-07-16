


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
import TableSkeleton from "../../common/tableSkelton";
import TableNoData from "../../common/noData";

const Inspection = () => {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInspections() {
      setLoading(true);
      try {
        const data = await FleetService.getAllInspections();
        console.log("data", data);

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
    "Inspector Name",
    "Inspector Email",
    "Inspection Date",
    "Description",
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      {loading ? (
        <TableCell colSpan={5} className="text-center text-zinc-400">
              <TableSkeleton/>
            </TableCell>
      ) : (
        <Table
          bleed
          className="[--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]"
        >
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
                  <TableCell className="text-zinc-500">
                    {item?.inspectedBy?.userId}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectedBy?.name || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectedBy?.email || "-"}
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
              <TableCell colSpan={7} className="text-center text-zinc-400">
                <TableNoData />
              </TableCell>
            )}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default Inspection;
