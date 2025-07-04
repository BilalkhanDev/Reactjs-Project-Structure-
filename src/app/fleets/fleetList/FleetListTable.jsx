import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";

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
              <TableCell>{fleet?.vin}</TableCell>
                <TableCell>{fleet?.bodyType}</TableCell>
              <TableCell>{fleet?.driverCarModel}</TableCell>
              <TableCell>{fleet?.source}</TableCell>
              <TableCell className="text-zinc-500">{fleet?.status}</TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};
export default FleetListTable;
