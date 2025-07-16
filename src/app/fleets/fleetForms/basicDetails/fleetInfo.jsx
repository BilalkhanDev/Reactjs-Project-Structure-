import React, { useState, useEffect } from "react";
import { Field, Label } from '../../../../components/fieldset'
import { Input } from '../../../../components/input'
import { Button } from '../../../../components/button'
import { Select } from "../../../../components/select";
import MultiSelect from "../../../../components/multi-select";
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Textarea } from "../../../../components/textarea.jsx";
import { capacityOptions, capitalize, fuelTypes, bodyTypes } from "../../../common/extras.jsx";
import FleetService from "../../../../services/fleetService/index.js";
import { useLocation } from "react-router-dom";


const validationSchema = Yup.object({
    setiDecall: Yup.string().required('Reg No. is required'),
    serviceAreas: Yup.string().required('Service Area(s) are required'),
    losDetails: Yup.string().required('Level Of Service is required'),
    spaceType: Yup.string().required('Space Type is required'),
    bodyType: Yup.string().required('Body Type is required'),
    capacities: Yup.string().required('Capacities is required'),
    equipments: Yup.string().required('Equipments is required'),
    fundingSources: Yup.string().required('Funding Sources is required'),
    vin: Yup.string().required('VIN is required'),
    gasCardNumber: Yup.string().required('Gas Card Number is required'),
    driverCarYear: Yup.string().required('Year is required'),
    driverCarColor: Yup.string().required('Color is required'),
    driverCarModel: Yup.string().required('Make & Model is required'),
    fuelType: Yup.string().required('Fuel Type is required'),
    owner: Yup.object({
        name: Yup.string().notRequired(),
        address: Yup.string().notRequired(),
        phone: Yup.string().notRequired(),
        business: Yup.string().notRequired(),
        licenseNo: Yup.string().notRequired(),
        latitude: Yup.string().notRequired(),
        longitude: Yup.string().notRequired(),
    }),
    dimensions: Yup.object({
        width: Yup.string().notRequired(),
        height: Yup.string().notRequired(),
        length: Yup.string().notRequired(),
        groundClearance: Yup.string().notRequired(),
        bedLength: Yup.string().notRequired(),
        rampWidth: Yup.string().notRequired(),
    })
});

const FleetInformation = () => {
    const initialValues = {
        setiDecall: "",
        serviceAreas: "",
        los: "",
        losDetails: "",
        spaceType: "",
        spaceTypeDetails: "",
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
        dimensions: {
            width: "",
            height: "",
            length: "",
            groundClearance: "",
            bedLength: "",
            rampWidth: ""
        }
    }

    const handleSubmit = (values, { resetForm }) => {
        console.log("Form Submitted:", values);
        resetForm();
    };

    // Service Area

    const [selectedServiceAreas, setSelectedServiceAreas] = useState([]);
    const [serviceAreaOptions, setServiceAreaOptions] = useState([]);

    useEffect(() => {
    async function fetchServiceAreas() {
        try {
        const response = await FleetService.getServiceAreas();
        const formattedOptions = response.map(area => ({
            label: area.name,
            value: area.id,
            color: '#007bff' 
        }));
        setServiceAreaOptions(formattedOptions);
        } catch (error) {
        console.error("Service Area fetch failed:", error);
        }
    }

    fetchServiceAreas();
    }, []);

    // Level OF Service

    const [losOptions, setLosOptions] = useState([]);

    useEffect(() => {
        async function fetchLOSOptions() {
        try {
            const response = await FleetService.getLOSOptions();
            setLosOptions(response || []);
        } catch (error) {
            console.error("LOS fetch failed:", error);
        }
        }

        fetchLOSOptions();
    }, []);

    //Funding Sources

    const [selectedFundingSources, setSelectedFundingSources] = useState([]);
    const [fundingSourceOptions, setFundingSourceOptions] = useState([]);

    useEffect(() => {
    async function fetchFundingSources() {
        try {
        const response = await FleetService.getFundingSources();
        const formatted = response.map(source => ({
            label: source.name,
            value: source.id,
            color: '#6c5ce7' 
        }));
        setFundingSourceOptions(formatted);
        } catch (error) {
        console.error("Funding source fetch failed:", error);
        }
    }

    fetchFundingSources();
    }, []);

    //Space types

    const [spaceTypeOptions, setSpaceTypeOptions] = useState([]);

    useEffect(() => {
    async function fetchSpaceTypes() {
        try {
        const response = await FleetService.getSpaceTypes();
        setSpaceTypeOptions(response || []);
        } catch (error) {
        console.error("Space Type fetch failed:", error);
        }
    }

    fetchSpaceTypes();
    }, []);

    //Equipments

    const [selectedEquipments, setSelectedEquipments] = useState([]);
    const [equipmentOptions, setEquipmentOptions] = useState([]);

    useEffect(() => {
    async function fetchEquipments() {
        try {
        const response = await FleetService.getEquipments();
        const formatted = response.map(e => ({
            label: e.name,
            value: e.id,
            color: '#17a2b8' // optional color
        }));
        setEquipmentOptions(formatted);
        } catch (error) {
        console.error("Equipment fetch failed:", error);
        }
    }

    fetchEquipments();
    }, []);
    
    const location = useLocation();

    const isEditMode = location.pathname.includes("edit");


    return (
        <>
            <div>
                <h2 className="text-2xl font-semibold pb-6 pt-6">
                    {isEditMode ? "Edit" : "Add"}
                </h2>
            </div>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ values, handleChange }) => (
                    <Form>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Field>
                                    <Label>Rig No.</Label>
                                    <Input
                                        type="text"
                                        name="setiDecall"
                                        value={values.setiDecall}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="setiDecall"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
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
                                    <ErrorMessage
                                        name="serviceAreas"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Level Of Service</Label>
                                    <Select
                                        name="losDetails"
                                        value={values.losDetails?.id || ''}
                                        onChange={(e) => {
                                        const selectedId = e.target.value;
                                        const selectedLOS = losOptions.find(opt => opt.id === parseInt(selectedId));
                                        setFieldValue("losDetails", selectedLOS);
                                        }}
                                    >
                                        <option value="">Select Level Of Service</option>
                                        {losOptions.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.title}
                                        </option>
                                        ))}
                                    </Select>
                                    <ErrorMessage
                                        name="losDetails"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Space Type</Label>
                                    <Select
                                        name="spaceType"
                                        value={values.spaceType}
                                        onChange={handleChange}
                                    >
                                        <option value="">-- Select Space Type --</option>
                                        {spaceTypeOptions.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.name}
                                        </option>
                                        ))}
                                    </Select>
                                    <ErrorMessage
                                        name="spaceType"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Body Type</Label>
                                    <Select
                                    as="select" // important if using Formik Field or custom select
                                    name="bodyType"
                                    value={values.bodyType}
                                    onChange={handleChange}
                                    >
                                    <option value="">-- Select Body Type --</option>
                                    {bodyTypes.map((option) => (
                                        <option key={option.value} value={option.value}>
                                        {capitalize(option.label)}
                                        </option>
                                    ))}
                                    </Select>
                                    <ErrorMessage
                                    name="bodyType"
                                    component="div"
                                    className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                                </div>
                            <div>
                                <Field>
                                    <Label>Equipments</Label>
                                    <MultiSelect
                                        options={equipmentOptions}
                                        value={selectedEquipments}
                                        onChange={setSelectedEquipments}
                                        placeholder="--Select Equipments--"
                                    />
                                    <ErrorMessage
                                        name="equipments"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Capacity</Label>
                                    <Select
                                    as="select" // important if using Formik Field or custom select
                                    name="capacities"
                                    value={values.capacities}
                                    onChange={handleChange}
                                    >
                                    <option value="">-- Select Capacity --</option>
                                    {capacityOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                        {option.label}
                                        </option>
                                    ))}
                                    </Select>
                                    <ErrorMessage
                                    name="capacities"
                                    component="div"
                                    className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                                </div>
                            <div>
                                <Field>
                                    <Label>Funding Sources</Label>
                                    <MultiSelect
                                        options={fundingSourceOptions}
                                        value={selectedFundingSources}
                                        onChange={setSelectedFundingSources}
                                        placeholder="--Select Funding Sources--"
                                    />
                                    <ErrorMessage
                                        name="fundingSources"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>VIN</Label>
                                    <Input
                                        type="text"
                                        name="vin"
                                        value={values.vin}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="vin"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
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
                                        name="driverCarYear"
                                        value={values.driverCarYear}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="driverCarYear"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Make & Model</Label>
                                    <Input
                                        type="text"
                                        name="driverCarModel"
                                        value={values.driverCarModel}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="driverCarModel"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Color</Label>
                                    <Input
                                        type="text"
                                        name="driverCarColor"
                                        value={values.driverCarColor}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="driverCarColor"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Fuel Type</Label>
                                    <Select
                                    as="select" // important if using Formik Field or custom select
                                    name="fuelType"
                                    value={values.fuelType}
                                    onChange={handleChange}
                                    >
                                    <option value="">-- Select Fuel Type --</option>
                                    {fuelTypes.map((option) => (
                                        <option key={option.value} value={option.value}>
                                        {capitalize(option.label)}
                                        </option>
                                    ))}
                                    </Select>
                                    <ErrorMessage
                                        name="fuelType"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Gas Card Number</Label>
                                    <Input
                                        type="text"
                                        name="gasCardNumber"
                                        value={values.gasCardNumber}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="gasCardNumber"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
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
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div>
                                <Field>
                                    <Label>Limitation</Label>
                                    <Textarea
                                        name="limitation"
                                        value={values.limitation}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="limitation"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Notes</Label>
                                    <Textarea
                                        name="notes"
                                        value={values.notes}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="notes"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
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
                                        name="owner.name"
                                        value={values.owner.name}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="owner.name"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Address</Label>
                                    <Input
                                        type="text"
                                        name="owner.address"
                                        value={values.owner.address}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="owner.address"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Phone Number</Label>
                                    <Input
                                        type="text"
                                        name="owner.phone"
                                        value={values.owner.phone}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="owner.phone"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Business Number</Label>
                                    <Input
                                        type="text"
                                        name="owner.business"
                                        value={values.owner.business}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="owner.business"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>License Number</Label>
                                    <Input
                                        type="text"
                                        name="owner.licenseNo"
                                        value={values.owner.licenseNo}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="owner.licenseNo"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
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
                                        name="dimensions.width"
                                        value={values.dimensions.width}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="dimensions.width"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Height <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                                    <Input
                                        type="text"
                                        name="dimensions.height"
                                        value={values.dimensions.height}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="dimensions.height"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Length <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                                    <Input
                                        type="text"
                                        name="dimensions.length"
                                        value={values.dimensions.length}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="dimensions.length"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Ground Clearance <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                                    <Input
                                        type="text"
                                        name="dimensions.groundClearance"
                                        value={values.dimensions.groundClearance}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="dimensions.groundClearance"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Bed Length <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                                    <Input
                                        type="text"
                                        name="dimensions.bedLength"
                                        value={values.dimensions.bedLength}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="dimensions.bedLength"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Ramp Width <span className="text-gray-500 text-xs font-semibold">(mm)</span></Label>
                                    <Input
                                        type="text"
                                        name="dimensions.rampWidth"
                                        value={values.dimensions.rampWidth}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="dimensions.rampWidth"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                        </div>
                        <div className="flex justify-end mt-6">
                            <Button type="submit">Submit</Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </>
    )
}

export default FleetInformation;