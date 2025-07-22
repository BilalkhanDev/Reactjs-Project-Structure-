import React , { useState }from "react";
import { useNavigate } from 'react-router-dom';
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'
import { Button } from '../../../../components/button'
import { Select } from "../../../../components/select";
import { Formik, Form, ErrorMessage } from 'formik';
import FleetService from "../../../../services/fleetService/index.js";
import * as Yup from 'yup';
import { fuelInductions, capitalize, campTypes, blockTypes, aspirations } from "../../../common/extras";

const validationSchema = Yup.object({
  engineSummary: Yup.string().required('Engine Summary is required'),
  engineBrand: Yup.string().required('Engine Brand is required'),
  aspiration: Yup.string().required('Aspiration is required'),
  blockType: Yup.string().required('Block Type is required'),
  bore: Yup.string().required('Bore is required'),
  camType: Yup.string().required('Cam Type is required'),
  compression: Yup.string().required('Compression is required'),
  cylinders: Yup.string().required('Cylinders is required'),
  displacement: Yup.string().required('Displacement is required'),
  fuelInduction: Yup.string().required('Fuel Induction is required'),
  maxHP: Yup.string().required('Max HP is required'),
  maxTorque: Yup.string().required('Max Torque is required'),
  redlineRPM: Yup.string().required('Redline RPM is required'),
  stroke: Yup.string().required('Stroke is required'),
  valves: Yup.string().required('Valves is required'),
});

const Engine = ({  isEdit = false, initialData = {}, fleetId }) => {
    const navigate = useNavigate();
    
    const [formValues, setFormValues] = useState({
        engineSummary: initialData?.engineSummary || '',
        engineBrand: initialData?.engineBrand || '',
        aspiration: initialData?.aspiration || '',
        blockType: initialData?.blockType || '',
        bore: initialData?.bore || '',
        camType: initialData?.camType || '',
        compression: initialData?.compression || '',
        cylinders: initialData?.cylinders || '',
        displacement: initialData?.displacement || '',
        fuelInduction: initialData?.fuelInduction || '',
        maxHP: initialData?.maxHP || '',
        maxTorque: initialData?.maxTorque || '',
        redlineRPM: initialData?.redlineRPM || '',
        stroke: initialData?.stroke || '',
        valves: initialData?.valves || ''
    });

    const handleSubmit = async (values, { resetForm }) => {
        const payload = {
            engine: {
                engineSummary: initialData?.engineSummary,
                engineBrand: initialData?.engineBrand,
                aspiration: initialData?.aspiration,
                blockType: initialData?.blockType,
                bore: initialData?.bore,
                camType: initialData?.camType,
                compression: initialData?.compression,
                cylinders: initialData?.cylinders,
                displacement: initialData?.displacement,
                fuelInduction: initialData?.fuelInduction,
                maxHP: initialData?.maxHP,
                maxTorque: initialData?.maxTorque,
                redlineRPM: initialData?.redlineRPM,
                stroke: initialData?.stroke,
                valves: initialData?.valves
            },
        };

        try {
            await FleetService.addEngine(fleetId, payload);
            console.log("Submitted:", payload);

            
            setFormValues({
                engineSummary: initialData?.engineSummary,
                engineBrand: initialData?.engineBrand,
                aspiration: initialData?.aspiration,
                blockType: initialData?.blockType,
                bore: initialData?.bore,
                camType: initialData?.camType,
                compression: initialData?.compression,
                cylinders: initialData?.cylinders,
                displacement: initialData?.displacement,
                fuelInduction: initialData?.fuelInduction,
                maxHP: initialData?.maxHP,
                maxTorque: initialData?.maxTorque,
                redlineRPM: initialData?.redlineRPM,
                stroke: initialData?.stroke,
                valves: initialData?.valves
            });

           
            resetForm({ values });
            navigate(`/fleets/${fleetId}`);
            
        } catch (error) {
            console.error("Error submitting weight data:", error);
        }
    };

    return (
        <>
        <div>
            <h2 className="text-2xl font-semibold pb-6 pt-6">Engine</h2>
        </div>
        <Formik
            initialValues={formValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize={true}
        >
        {({ values, handleChange }) => (
        <Form>
            <div className="grid grid-cols-2 gap-4">
            <div>
                <Field>
                    <Label>Engine Summary</Label>
                    <Input
                    type="text"
                    name="engineSummary"
                    value={values.engineSummary}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="engineSummary"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Engine Brand</Label>
                    <Input
                    type="text"
                    name="engineBrand"
                    value={values.engineBrand}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="engineBrand"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Aspiration</Label>
                    <Select
                    as="select" 
                    name="aspiration"
                    value={values.aspiration}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Camp Type --</option>
                    {aspirations.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
                    </Select>
                    <ErrorMessage
                        name="aspiration"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Block Type</Label>
                    <Select
                    as="select" 
                    name="blockType"
                    value={values.blockType}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Block Type --</option>
                    {blockTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
                    </Select>
                    <ErrorMessage
                        name="blockType"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field name="bore">
                    {({ field }) => (
                    <div>
                        <Label>Bore</Label>
                        <div className="relative">
                        <Input
                            {...field}
                            type="number"
                        />
                        <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
                            in
                        </span>
                        </div>
                        <ErrorMessage
                        name="bore"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </div>
                    )}
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Cam Type</Label>
                    <Select
                    as="select" 
                    name="camType"
                    value={values.camType}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Camp Type --</option>
                    {campTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
                    </Select>
                    <ErrorMessage
                        name="camType"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Compression</Label>
                    <Input
                    type="number"
                    name="compression"
                    value={values.compression}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="compression"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Cylinders</Label>
                    <Input
                    type="number"
                    name="cylinders"
                    value={values.cylinders}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="cylinders"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Displacment</Label>
                    <Input
                    type="number"
                    name="displacement"
                    value={values.displacement}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="displacement"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Fuel Induction</Label>
                    <Select
                    as="select" 
                    name="fuelInduction"
                    value={values.fuelInduction}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Fuel Induction --</option>
                    {fuelInductions.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
                    </Select>
                    <ErrorMessage
                        name="fuelInduction"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Max HP</Label>
                    <Input
                    type="number"
                    name="maxHP"
                    value={values.maxHP}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="maxHP"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Max Torque</Label>
                    <Input
                    type="number"
                    name="maxTorque"
                    value={values.maxTorque}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="maxTorque"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Redline RPM</Label>
                    <Input
                    type="number"
                    name="redlineRPM"
                    value={values.redlineRPM}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="redlineRPM"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Storke</Label>
                    <Input
                    type="number"
                    name="stroke"
                    value={values.stroke}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="stroke"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
            <div>
                <Field>
                    <Label>Valves</Label>
                    <Input
                    type="number"
                    name="valves"
                    value={values.valves}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="valves"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
            </div>
        </div>
        <div className="flex justify-end mt-6">
            <Button type="submit">{isEdit ? "submit" : "Submit"}</Button>
        </div>
        </Form>
        )}
        </Formik>
        </>
    )
} 

export default Engine
;