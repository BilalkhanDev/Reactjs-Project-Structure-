import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import FleetService from "../../../services/fleetService";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";
import AddServiceForm from "./addServiceForm";
import { Button } from "../../../components/button";
import TableSkeleton from "../../common/tableSkelton";
import TableNoData from "../../common/noData";

const ServiceListTable = ({ fleetId }) => {
  const [serviceHistory, setServiceHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!fleetId) return;

    async function fetchServiceHistory() {
      setLoading(true);
      try {
        const data = await FleetService.getAllServiceHistory(fleetId);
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

  const header = ["Service Id", "Odometer", "Repair Priority Class", "Start Date", "Completion Date", "Reference", "Comments"];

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
        {loading ? (
          <TableRow>
            <TableCell colSpan={5} className="text-center text-zinc-400">
              <TableSkeleton/>
            </TableCell>
          </TableRow>
        ) : serviceHistory && serviceHistory.length > 0 ? (
          serviceHistory.map((item) => (
            <TableRow key={item._id}>
              <TableCell className="text-zinc-500">{item._id || "-"}</TableCell>
              <TableCell className="text-zinc-500">{item.odometer || "-"}</TableCell>
              <TableCell className="text-zinc-500">{item.repairPriorityClass || "-"}</TableCell>
              <TableCell className="text-zinc-500">
                {item.startDate ? new Date(item.startDate).toLocaleDateString() : "-"}
              </TableCell>
              <TableCell className="text-zinc-500">
                {item.completionDate ? new Date(item.completionDate).toLocaleDateString() : "-"}
              </TableCell>
              <TableCell className="text-zinc-500">{item.reference || "-"}</TableCell>
              <TableCell className="text-zinc-500">{item.comments || "-"}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7} className="text-center text-zinc-400">
              <TableNoData/>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

// const ServiceHistory = () => {
//   const [showAddServiceForm, setShowAddServiceForm] = useState(false);
//   const { fleetId } = useParams(); // 🚨 Make sure your route includes `:fleetId`

//   return (
//     <div className="relative space-y-4">
//       <div className="flex justify-end">
//         <Button
//           type="button"
//           onClick={() => setShowAddServiceForm(true)}
//           className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800"
//         >
//           Add Service Entry
//         </Button>
//       </div>

//       <ServiceListTable fleetId={fleetId} />

//       {showAddServiceForm && (
//         <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
//           <div className="bg-white w-[1200px] max-h-[90vh] overflow-y-auto rounded-xl shadow-lg p-6 relative">
//             <button
//               onClick={() => setShowAddServiceForm(false)}
//               className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
//             >
//               &times;
//             </button>
//             <AddServiceForm onClose={() => setShowAddServiceForm(false)} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };
const ServiceHistory = () => {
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
          Add Service Entry
        </Button>
      </div>

      <ServiceListTable fleetId={fleetId} />
    </div>
  );
};

export default ServiceHistory;
