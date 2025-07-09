import React , { useState }from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'
import { Button } from '../../../../components/button'
import { Select } from "../../../../components/select";
import { form } from "framer-motion/m";

const Engine = () => {
    const [formData, setFormData] = useState({
    engineSummary :"",
    engineBrand: "",
    aspiration: "",
    blockType: "",
    bore: "",
    camType: "",
    compression: "",
    cylinders: "",
    displacement: "",
    fuelInduction: "",
    maxHP: "",
    maxTorque: "",
    redlineRPM: "",
    stroke: "",
    valves: ""
    });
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
            <h2 className="text-2xl font-semibold pb-6 pt-6">Engine</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <Field>
                    <Label>Engine Summary</Label>
                    <Input
                    type="text"
                    name="engineSummary"
                    value={formData.engineSummary}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Engine Brand</Label>
                    <Input
                    type="text"
                    name="engineBrand"
                    value={formData.engineBrand}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Aspiration</Label>
                    <Select
                    type="text"
                    name="aspiration"
                    value={formData.aspiration}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Block Type</Label>
                    <Select
                    type="text"
                    name="blockType"
                    value={formData.blockType}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Bore</Label>
                    <Select
                    type="text"
                    name="bore"
                    value={formData.bore}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Cam Type</Label>
                    <Select
                    type="text"
                    name="camType"
                    value={formData.camType}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Compression</Label>
                    <Select
                    type="text"
                    name="compression"
                    value={formData.compression}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Cylinders</Label>
                    <Select
                    type="text"
                    name="cylinders"
                    value={formData.cylinders}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Displacment</Label>
                    <Select
                    type="text"
                    name="displacement"
                    value={formData.displacement}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Fuel Induction</Label>
                    <Select
                    type="text"
                    name="fuelInduction"
                    value={formData.fuelInduction}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Max HP</Label>
                    <Select
                    type="text"
                    name="maxHP"
                    value={formData.maxHP}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Max Torque</Label>
                    <Select
                    type="text"
                    name="maxTorque"
                    value={formData.maxTorque}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Redline RPM</Label>
                    <Select
                    type="text"
                    name="redlineRPM"
                    value={formData.redlineRPM}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Storke</Label>
                    <Select
                    type="text"
                    name="stroke"
                    value={formData.stroke}
                    onChange={handleChange}
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Valves</Label>
                    <Select
                    type="text"
                    name="valves"
                    value={formData.valves}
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

export default Engine
;