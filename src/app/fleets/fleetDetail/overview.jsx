
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "../../../components/description-list";
import { Subheading } from "../../../components/heading";

function Overview({ basicDetails, driver, owner }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 mt-6">
      {/* Left Section – Fleet Basic Details */}
      <div className="bg-white rounded-lg shadow p-6 w-full lg:w-2/3">
        <Subheading>Fleet Basic Details</Subheading>
        <DescriptionList className="mt-4">
          <DescriptionTerm>ID</DescriptionTerm>
          <DescriptionDetails>{basicDetails._id || "- "}</DescriptionDetails>

          <DescriptionTerm>Name</DescriptionTerm>
          <DescriptionDetails>{basicDetails.driverCarModel || "- "}</DescriptionDetails>

          <DescriptionTerm>VIN</DescriptionTerm>
          <DescriptionDetails>{basicDetails.vin || "- "}</DescriptionDetails>

          <DescriptionTerm>Status</DescriptionTerm>
          <DescriptionDetails>{basicDetails.status || "- "}</DescriptionDetails>

          <DescriptionTerm>Location</DescriptionTerm>
          <DescriptionDetails>US</DescriptionDetails>
        </DescriptionList>
      </div>

      {/* Right Section – Driver Info */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        {/* Driver Info Box */}
        <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">
            Driver Info
          </Subheading>
          <DescriptionList>
            <DescriptionTerm>ID</DescriptionTerm>
            <DescriptionDetails>{driver?._id || "- "}</DescriptionDetails>

            <DescriptionTerm>Name</DescriptionTerm>
            <DescriptionDetails>{driver?.displayName || ""}</DescriptionDetails>

            <DescriptionTerm>Profile Image</DescriptionTerm>
            <DescriptionDetails>
              <img
                src={driver?.profileImageURL || "- "}
                alt="Driver"
                className="w-10 h-10 rounded-full object-cover"
              />
            </DescriptionDetails>
          </DescriptionList>
        </div>

        {/* Reported Issues Box */}
        <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">
            Owner Information
          </Subheading>
           <DescriptionList>
            <DescriptionTerm>Name</DescriptionTerm>
            <DescriptionDetails>{owner?.name || '-'}</DescriptionDetails>
            <DescriptionTerm>Address</DescriptionTerm>
            <DescriptionDetails>{owner?.address || '-'}</DescriptionDetails>
            <DescriptionTerm>Business</DescriptionTerm>
            <DescriptionDetails>{owner?.business || '-'}</DescriptionDetails>
            <DescriptionTerm>License No</DescriptionTerm>
            <DescriptionDetails>{owner?.licenseNo || '-'}</DescriptionDetails>
          </DescriptionList>
        </div>
      </div>
    </div>
  );
}

export default Overview;
