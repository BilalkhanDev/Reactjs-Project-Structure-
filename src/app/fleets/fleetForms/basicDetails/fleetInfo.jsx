import React , { useState }from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'
import { Button } from '../../../../components/button'
import { Select } from "../../../../components/select";
import MultiSelect from "../../../../components/multi-select";



const FleetInformation = () => {
    const [formData, setFormData] = useState({
        setiDecall: "",
        serviceAreas: "",
        los: "",
        spaceType: "",
        bodyType: "",
        capacities: "",
        equipments: "",
        fundingSources: "",
        vin: "",
        gasCardNumber: "",
        limitation: "",
        notes: "",
        status: "",
        driverCarColor: "",
        driverCarModel: "",
        driverCarYear: "",
        fuelType: "",
        owner: {
            name: "",
            address: "",
            phone: "",
            business: "",
            licenseNo: "",
            latitude: "",
            longitude: ""
        },
        dimensions:{
            width: "",
            height: "",
            length: "",
            groundClearance: "",
            bedLength: "",
            rampWidth: ""
        }
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear error if user fixes input
        if (value.trim() !== '') {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };
    const [selectedServiceAreas, setSelectedServiceAreas] = useState([]);

    const serviceAreaOptions = [
    { label: 'New York', value: 'new-york', color: '#007bff' },
    { label: 'California', value: 'california', color: '#28a745' },
    { label: 'Texas', value: 'texas', color: '#ffc107' },
    ];
    return (
        <>
            <div>
                <h2 className="text-2xl font-semibold pb-6 pt-6">Fleet Information</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Field>
                        <Label>Rig No.</Label>
                        <Input
                        type="text"
                        name="name"
                        value={formData.setiDecall}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Service Area(s)</Label>
                        <MultiSelect
                            options={serviceAreaOptions}
                            value={selectedServiceAreas}
                            onChange={setSelectedServiceAreas}
                            placeholder="--Select Service Area(s)--"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Level of Service</Label>
                        <Select
                            type="text"
                            name="los"
                            value={formData.los}
                            onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Space Type</Label>
                        <Select
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Body Type</Label>
                        <Select
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Equipments</Label>
                        <Select
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Capacity</Label>
                        <Select
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Funding Sources</Label>
                        <Select
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>VIN</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>License Plate</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Current Meter</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Year</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Make & Model</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Color</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Fuel Type</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Gas Card Number</Label>
                        <Input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                <Field>
                    <Label>Status</Label>
                    <Select
                    name="status"
                    onChange={handleChange}
                    >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    /</Select>
                </Field>
            </div>
            </div>
            <div>
                <h2 className="text-2xl font-semibold py-6">Owner Details</h2>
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
            <div>
                <h2 className="text-2xl font-semibold py-6">Dimensions</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                <Field>
                    <Label>Width <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                    <Input
                    type="text"
                    name="width"
                    value={formData.width}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Height <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                    <Input
                    type="text"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Length <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                    <Input
                    type="text"
                    name="length"
                    value={formData.length}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Ground Clearance <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                    <Input
                    type="text"
                    name="business"
                    value={formData.groundClearance}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Bed Length <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                    <Input
                    type="text"
                    name="bedLength"
                    value={formData.bedLength}
                    onChange={handleChange}
                    />
                </Field>
                </div>
                <div>
                <Field>
                    <Label>Ramp Width <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                    <Input
                    type="text"
                    name="rampWidth"
                    value={formData.rampWidth}
                    onChange={handleChange}
                    />
                </Field>
                </div>
            </div>
            <div className="flex justify-end mt-6">
                <Button type="submit">Submit</Button>
            </div>
        </>
    )
} 

export default FleetInformation;