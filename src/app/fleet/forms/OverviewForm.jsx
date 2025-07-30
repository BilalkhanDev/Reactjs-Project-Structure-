import React, { useState, useEffect } from "react";
import { Field, Label } from 'components/fieldset'
import { Input } from 'components/input'
import { Button } from 'components/button'
import { Select } from "components/select";
import MultiSelect from "components/multi-select";
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Textarea } from "components/textarea.jsx";
// import { capacityOptions, capitalize, fuelTypes, bodyTypes } from "../../../common/extras.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import { bodyTypes, capacityOptions, fuelTypes } from "../../../constant/index.js";
import { capitalize } from "../../../utils";
import fleetService from "../service/fleet.service.js";
import { useFleetExtras } from "../../common/extras.jsx";


const validationSchema = Yup.object({
    setiDecall: Yup.string().required('Reg No. is required'),
    serviceAreas: Yup.array().min(1, 'Service Area(s) are required'),
    los: Yup.string().required('Level Of Service is required'),
    spaceType: Yup.string().required('Space Type is required'),
    bodyType: Yup.string().required('Body Type is required'),
    capacity: Yup.string().required('Capacities is required'),
    equipments: Yup.array().min(1, 'Equipments is required'),
    fundingSources: Yup.array().min(1, 'Funding Sources is required'),
    vin: Yup.string().required('VIN is required'),
    gasCardNumber: Yup.string().required('Gas Card Number is required'),
    driverCarYear: Yup.string().required('Year is required'),
    driverCarNumber: Yup.string().required('Driver Car Number is required'),
    driverCarColor: Yup.string().required('Color is required'),
    driverCarModel: Yup.string().required('Make & Model is required'),
    fuelType: Yup.string().required('Fuel Type is required'),
    realOdometer: Yup.string().required('Real Odometer is required'),
    limitation: Yup.string().notRequired(),
    notes: Yup.string().notRequired(),
    owner: Yup.object({
        name: Yup.string().notRequired(),
        address: Yup.string().notRequired(),
        phone: Yup.string().notRequired(),
        business: Yup.string().notRequired(),
        licenseNo: Yup.string().notRequired(),
        latitude: Yup.string().notRequired(),
        longitude: Yup.string().notRequired(),
    })
});

const OverviewForm = ({initialData}) => {
    const navigate = useNavigate();
    
    const [formValues, setFormValues] = useState({
        setiDecall: "",
        serviceAreas: [],
        los: "",
        vin: "",
        capacity: "",
        driverCarNumber: "",
        driverCarModel: "",
        driverCarYear: "",
        driverCarColor: "",
        bodyType: "",
        fuelType: "",
        realOdometer: "",
        gasCardNumber: "",
        status: "",
        limitation: "",
        notes: "",
        spaceType: "",
        fundingSources: [],
        equipments: [],
        owner: {
            name: "",
            address: "",
            phone: "",
            business: "",
            licenseNo: "",
            latitude: "",
            longitude: ""
        }
    });

    useEffect(() => {
        if (initialData) {
            setFormValues(prev => {
            const isSame = JSON.stringify(prev) === JSON.stringify(initialData);
            return isSame ? prev : initialData;
            });
        }
    }, [initialData]);

    const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      setiDecall: values.setiDecall,
        serviceAreas: values.serviceAreas,
        los: values.los,
        vin: values.vin,
        capacity: values.capacity,
        driverCarNumber: values.driverCarNumber,
        driverCarModel: values.driverCarModel,
        driverCarYear: values.driverCarYear,
        driverCarColor: values.driverCarColor,
        bodyType: values.bodyType,
        fuelType: values.fuelType,
        realOdometer: values.realOdometer,
        gasCardNumber: values.gasCardNumber,
        status: values.status,
        limitation: values.limitation,
        notes: values.notes,
        spaceType: values.spaceType,
        fundingSources: values.fundingSources,
        equipments: values.equipments,
        owner: {
            name: values.name,
            address: values.address,
            phone: values.phone,
            business: values.business,
            licenseNo: values.licenseNo,
            latitude: values.latitude,
            longitude: values.longitude
        }
    };


    try {
      const resp=  await fleetService.createFleet(payload);      
      setFormValues(values);
      resetForm({ values });
      navigate(`/fleets}`);
    } catch (error) {
      console.error("Error submitting add data:", error);
    }
  };

    const {
        selectedServiceAreas,
        setSelectedServiceAreas,
        serviceAreaOptions,
        losOptions,
        selectedFundingSources,
        setSelectedFundingSources,
        fundingSourceOptions,
        spaceTypeOptions,
        equipmentOptions,
    } = useFleetExtras();

    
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
                initialValues={formValues}
                //validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize={true}
            >
                {({ values, handleChange, setFieldValue }) => (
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
                                        name="serviceAreas"
                                        options={serviceAreaOptions}
                                        value={serviceAreaOptions.filter(opt => values?.serviceAreas.includes(opt.value))}
                                        onChange={(selected) => {
                                            const selectedValues = selected ? selected.map(opt => opt.value) : [];
                                            setFieldValue("serviceAreas", selectedValues);
                                        }}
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
                                    name="los"
                                    value={values.los}
                                    onChange={(e) => {
                                        const selectedId = e.target.value;
                                        const selectedLOS = losOptions.find(opt => opt.id === selectedId);
                                        setFieldValue("los", selectedId);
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
                                    name="los"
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
                                        onChange={(e) => {
                                            const selectedId = e.target.value;
                                            const selectedSpaceType = spaceTypeOptions.find(opt => opt.id === selectedId);
                                            setFieldValue("spaceType", selectedId);
                                            setFieldValue("spaceTypeDetails", selectedSpaceType);
                                        }}
                                    >
                                        <option value="">-- Select Space Type --</option>
                                        {spaceTypeOptions.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.title}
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
                                        name="equipments"
                                        options={equipmentOptions}
                                        value={equipmentOptions.filter(opt => values?.equipments.includes(opt.value))}
                                        onChange={(selected) => {
                                            const selectedValues = selected ? selected.map(opt => opt.value) : [];
                                            setFieldValue("equipments", selectedValues);
                                        }}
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
                                    name="capacity"
                                    value={values.capacity}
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
                                    name="capacity"
                                    component="div"
                                    className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                                </div>
                            <div>
                                <Field>
                                    <Label>Funding Sources</Label>
                                    <MultiSelect
                                        name="fundingSources"
                                        options={fundingSourceOptions}
                                        value={fundingSourceOptions.filter(opt => values?.fundingSources.includes(opt.value))}
                                        onChange={(selected) => {
                                            const selectedValues = selected ? selected.map(opt => opt.value) : [];
                                            setFieldValue("fundingSources", selectedValues);
                                        }}
                                        placeholder="--Select Funding Source--"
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
                                    <Label>Car Number</Label>
                                    <Input
                                        type="text"
                                        name="driverCarNumber"
                                        value={values.driverCarNumber}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="driverCarNumber"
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
                                    <Label>RealOdo meter</Label>
                                    <Input
                                        type="text"
                                        name="realOdometer"
                                        value={values.realOdometer}
                                        onChange={handleChange}
                                    />
                                    <ErrorMessage
                                        name="realOdometer"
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
                                        value={values.status}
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
                        <div className="flex justify-end mt-6">
                            <Button type="submit">Submit</Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </>
    )
}

export default OverviewForm;