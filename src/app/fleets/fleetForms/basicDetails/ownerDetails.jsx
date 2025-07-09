import React, { useState } from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'

const OwnerDetails = () => {
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        phone: "",
        business: "",
        licenseNo: "",
        latitude: "",
        longitude: ""
    })
    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
    return (
        <>
            <div>
                <h2 className="text-2xl font-semibold pb-6">Owner Details</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                <Field>
                    <Label>Name</Label>
                    <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Address</Label>
                    <Input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Phone Number</Label>
                    <Input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Business Number</Label>
                    <Input
                    type="text"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>License Number</Label>
                    <Input
                    type="text"
                    name="licenseNo"
                    value={formData.licenseNo}
                    onChange={handleChange}
                    />
                </Field>
                </div>
            </div>
        </>
    )
} 

export default OwnerDetails;