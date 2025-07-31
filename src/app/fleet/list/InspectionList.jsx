import { useEffect, useRef, useState } from "react";
import { Button } from "../../../theme/components/button";
import fleetService from "../service/fleet.service";
import { SkeletonList } from "../../../theme/components/skeltons/listSkelton";
import { useNavigate } from "react-router";

const InspectionList = ({fleetId}) => {
    const [inspectionData, setInspectionData] = useState([])
    const [selectedId, setSelectedId] = useState(null);
    const [inspectionLoading, setInspectionLoading] = useState(false)
    const inspectionList = useRef(false)
    const navigate =useNavigate()

    const fetchInspectionData = async () => {
        setInspectionLoading(true)
        const response = await fleetService.getInspectionSpecficDetails();
        if (response?.data) {
            setInspectionData(response?.data)
        }
        setTimeout(()=>{
            setInspectionLoading(false)
        },200)
      
    }

    useEffect(() => {
        if (inspectionList.current == false) {
            inspectionList.current = true
            fetchInspectionData()
        }
    }, [])
    const handleSelect=(id)=>{
    setSelectedId(id)
   navigate(`/fleets/${fleetId}/inspection/${id}`);


    }

    return (
       <div className="space-y-4">
      {inspectionLoading ? (
        <SkeletonList rows={4} cols={1} />
      ) : inspectionData?.length > 0 ? (
        <ul className="space-y-2">
          {inspectionData.map((form) => {
           
            return (
              <li
                key={form.id}
                onClick={() => handleSelect(form?._id)}
                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition 
                  bg-white shadow 
                  ${selectedId? "border border-primary" : "border border-transparent"} 
                  hover:border-primary`}
              >
                <span className="text-base font-medium">{form?.name}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="p-6 text-gray-500 text-center bg-white rounded-lg border shadow">
          No inspection forms available.
        </div>
      )}
    </div>

    );

};

export default InspectionList;
