import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "components/table";
import { Button } from "components/button";
import TableSkeleton from "components/skeltons/tableSkelton";
import TableNoData from "components/no-data-palceholders/NoTableData";
import { NavLink } from "react-router-dom";
import { Badge } from "components/badges/badge";
import fleetService from "../service/fleet.service";

const ServiceTable= ({ fleetId }) => {
  const [serviceHistory, setServiceHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!fleetId) return;

    async function fetchServiceHistory() {
      setLoading(true);
      try {
        const data = await fleetService.getAllServiceHistory(fleetId);
        console.log("Fetched service history:", data);
        setServiceHistory(data || []);
      } catch (error) {
        console.error("Error fetching service history:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchServiceHistory();
  }, [fleetId]);

  const header = ["Service Id", "Odometer", "Repair Priority Class", "Start Date", "Completion Date", "Reference", "Comments","Issues Count","Actions",];

 return (
  <>
    {loading ? (
      <TableSkeleton columns={9} rows={5} />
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
          {serviceHistory && serviceHistory.length > 0 ? (
            serviceHistory.map((item) => (
              <TableRow key={item._id}>
                <TableCell className="text-zinc-500">{item._id || "-"}</TableCell>
                <TableCell className="text-zinc-500">
                  {item.odometer || "-"}
                </TableCell>
                <TableCell className="text-zinc-500">
                  {item.repairPriorityClass || "-"}
                </TableCell>
                <TableCell className="text-zinc-500">
                  {item.startDate
                    ? new Date(item.startDate).toLocaleDateString()
                    : "-"}
                </TableCell>
                <TableCell className="text-zinc-500">
                  {item.completionDate
                    ? new Date(item.completionDate).toLocaleDateString()
                    : "-"}
                </TableCell>
                <TableCell className="text-zinc-500">
                  {item.reference || "-"}
                </TableCell>
                <TableCell className="text-zinc-500">
                  {item.comments || "-"}
                </TableCell>
                <TableCell className="text-zinc-500">
                  <Badge>{item.issuesCount || "-"}</Badge>
                </TableCell>
                <TableCell className="flex items-center justify-start ">
                  <NavLink to={`/add-service/${item._id}`}>
                    <PencilSquareIcon height={30} width={30} className="w-5 h-5 text-zinc-500 cursor-pointer"/>
                  </NavLink>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={header.length} className="text-center text-zinc-400">
                <TableNoData />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    )}
  </>
);

};

const ServiceDetails = () => {
  const { fleetId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="relative space-y-4">
      <div className="flex justify-end">
        <Button
          type="button"
          onClick={() => navigate(`/fleet/${fleetId}/add-service`)}
          className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800"
        >
          Add  
        </Button>
      </div>

      <ServiceTable fleetId={fleetId} />
    </div>
  );
};

export default ServiceDetails;
