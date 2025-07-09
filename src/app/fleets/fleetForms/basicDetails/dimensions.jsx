import React, { useState } from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'

const Dimensions = () => {
    const [formData, setFormData] = useState({
        width: "",
        height: "",
        length: "",
        groundClearance: "",
        bedLength: "",
        rampWidth: ""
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
                <h2 className="text-2xl font-semibold pb-6">Dimensions</h2>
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
        </>
    )
} 

export default Dimensions;