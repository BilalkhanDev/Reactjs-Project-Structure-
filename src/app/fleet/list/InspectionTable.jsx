import React, { useEffect, useRef, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "components/table";
import TableSkeleton from "components/skeltons/tableSkelton";
import TableNoData from "components/no-data-palceholders/NoTableData";
import { NavLink } from "react-router-dom";
import { EyeIcon } from "@heroicons/react/24/outline";
import inspectionService from "../service/inspection.service";

const InspectionTable = ({ fleetId }) => {

  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchInspectionData = useRef(false)
  const fetchInspections = async () => {
    setLoading(true);
    try {
      const response = await inspectionService.getInspectionByFleetId(fleetId);
      setInspections(response?.data|| []);
    } catch (error) {
      console.error("Error fetching inspections:", error);
    } finally {
      setLoading(false);
    }
  }
   
  useEffect(() => {
    if (!fetchInspectionData.current) {
      fetchInspectionData.current = true
      fetchInspections();
   
    }

  }, []);

  const header = [
    "Inspection ID",
    "Inspector Name",
    "Inspector Email",
    "Inspection Date",
    "Inspection Form",
    "Description",
    "Actions"
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      {loading ? (
        <TableSkeleton columns={6} rows={5} />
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
                    {item?.inspectedBy?.userId || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectedBy?.name || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectedBy?.email || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.createdAt
                      ? new Date(item?.createdAt).toLocaleDateString()
                      : "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectionId?.name || "-"}
                  </TableCell>
                  <TableCell className="text-zinc-500">
                    {item?.inspectionId?.description || "-"}
                  </TableCell>
                  <TableCell>
                    <NavLink to={`/fleets/inspection-details/${item._id}`}>
                      <EyeIcon height={30} width={30} className="w-5 h-5 text-zinc-500 cursor-pointer" />
                    </NavLink>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={header.length}
                  className="text-center text-zinc-400 py-6"
                >
                  <TableNoData />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </div>
  );


};

export default InspectionTable;
