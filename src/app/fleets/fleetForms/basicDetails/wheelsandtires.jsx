import React , { useState }from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'
import { Button } from '../../../../components/button'
import { Select } from "../../../../components/select";
import MultiSelect from "../../../../components/multi-select";

const WheelAndTires = () => {
    const [formData, setFormData] = useState({
        driveType: "",
        brakeSystem: "",
        frontTrackWidth: "",
        rearTrackWidth: "",
        wheelbase: "",
        frontWheelDiameter: "",
        rearWheelDiameter: "",
        rearAxle: "",
        frontTireType: "",
        frontTirePSI: "",
        rearTireType: "",
        rearTirePSI: ""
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
            <h2 className="text-2xl font-semibold pb-6 pt-6">Wheels And Tires</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Field>
                        <Label>Drive Type</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.driveType}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Break system</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.brakeSystem}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Track Width</Label>
                        <Select
                        type="text"
                        name=""
                        value={formData.frontTrackWidth}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Track Width</Label>
                        <Select
                        type="text"
                        name=""
                        value={formData.rearTrackWidth}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Wheel Base</Label>
                        <Select
                        type="text"
                        name=""
                        value={formData.wheelbase}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Wheel Diameter</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.frontWheelDiameter}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Wheel Diameter</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.rearWheelDiameter}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Axle</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.rearAxle}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Tire Type</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.frontTireType}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Tire PSI</Label>
                        <Input
                        type="text"
                        name=""
                        value={formData.frontTirePSI}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Tire Type</Label>
                        <Select
                        type="text"
                        name=""
                        value={formData.rearTireType}
                        onChange={handleChange}
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Tire PSI</Label>
                        <Select
                        type="text"
                        name=""
                        value={formData.rearTirePSI}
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

export default WheelAndTires;