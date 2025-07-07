
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "../../../components/description-list";
import { Heading, Subheading } from "../../../components/heading";

function Overview() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 mt-6">
      {/* Left Section – Fleet Basic Details */}
      <div className="bg-white rounded-lg shadow p-6 w-full lg:w-2/3">
        <Subheading>Fleet Basic Details</Subheading>
        <DescriptionList className="mt-4">
          <DescriptionTerm>ID</DescriptionTerm>
          <DescriptionDetails>66ba2c3f34ec68dde0c50805</DescriptionDetails>

          <DescriptionTerm>Name</DescriptionTerm>
          <DescriptionDetails>Toyota Highlander</DescriptionDetails>

          <DescriptionTerm>VIN</DescriptionTerm>
          <DescriptionDetails>4HGBH41JXMN40914</DescriptionDetails>

          <DescriptionTerm>Status</DescriptionTerm>
          <DescriptionDetails>active</DescriptionDetails>

          <DescriptionTerm>Location</DescriptionTerm>
          <DescriptionDetails>US</DescriptionDetails>
        </DescriptionList>
      </div>

      {/* Right Section – Driver Info */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        {/* Driver Info Box */}
        <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg  mb-4">
            Driver Info
          </Subheading>
          <DescriptionList>
            <DescriptionTerm>ID</DescriptionTerm>
            <DescriptionDetails>66c8aacd3ca9406b09a44982</DescriptionDetails>

            <DescriptionTerm>Name</DescriptionTerm>
            <DescriptionDetails>Celeste Areolla</DescriptionDetails>

            <DescriptionTerm>Profile Image</DescriptionTerm>
            <DescriptionDetails>
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Driver"
                className="w-10 h-10 rounded-full object-cover"
              />
            </DescriptionDetails>
          </DescriptionList>
        </div>

        {/* Reported Issues Box */}
         <div className="bg-white rounded-lg shadow p-6">
          <Subheading level="h3" className="text-lg mb-4">
            Driver Info
          </Subheading>
          <DescriptionList>
            <DescriptionTerm>Issue 1</DescriptionTerm>
            <DescriptionDetails>Flat tire</DescriptionDetails>

            <DescriptionTerm>Issue 2</DescriptionTerm>
            <DescriptionDetails>Engine Check</DescriptionDetails>

            <DescriptionTerm>Issue 3</DescriptionTerm>
            <DescriptionDetails>Oil leakage</DescriptionDetails>
          </DescriptionList>
        </div>
      </div>
    </div>
  );
}

export default Overview;
