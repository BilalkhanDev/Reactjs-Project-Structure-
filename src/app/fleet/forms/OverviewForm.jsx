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
import { useNavigate, useParams } from "react-router-dom";
import { bodyTypes, capacityOptions, fuelTypes } from "../../../constant/index.js";
import { capitalize } from "../../../utils";
import fleetService from "../service/fleet.service.js";
import { useFleetExtras } from "../../common/extras.jsx";
import Spinner from "../../../theme/components/spinner.jsx";


const validationSchema = Yup.object({
    setiDecall: Yup.string().required('Reg No. is required'),
    serviceAreas: Yup.array().min(1, 'Service Area(s) are required'),
    los: Yup.string().required('Level Of Service is required'),
    spaceType: Yup.string().required('Space Type is required'),
    bodyType: Yup.string().required('Body Type is required'),
    type: Yup.string().required('Fleet Type is required'),
    group: Yup.string().required('Company is required'),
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
    status: Yup.string().required('Status is required'),
    limitation: Yup.string().notRequired(),
    notes: Yup.string().notRequired(),
});

const OverviewForm = () => {
    
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    
    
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
        type: "",
        group: "",
        fuelType: "",
        realOdometer: "",
        gasCardNumber: "",
        status: "",
        limitation: "",
        notes: "",
        spaceType: "",
        fundingSources: [],
        equipments: [],
    });

    useEffect(() => {
      if (id) {
        setLoading(true);
        fleetService.getFleetById(id)
          .then((res) => {
            setFormValues({
                setiDecall: res?.setiDecall || "",
                serviceAreas: Array.isArray(res.serviceAreas) ? res.serviceAreas.map(item => item._id) : res.serviceAreas?._id
                ? [res.serviceAreas._id]
                : [],
                los: res?.los?._id || res.los || "",
                vin: res?.vin || "",
                capacity: res?.capacity || "",
                driverCarNumber: res?.driverCarNumber || "",
                driverCarModel: res?.driverCarModel || "",
                driverCarColor: res?.driverCarColor || "",
                driverCarYear: res?.driverCarYear || "",
                bodyType: res?.bodyType || "",
                type: res?.type?._id || res.type || "",
                group: res?.group?._id || res.group || "",
                fuelType: res?.fuelType?._id || res.fuelType || "",
                realOdometer: res?.realOdometer || "",
                gasCardNumber: res?.gasCardNumber || "",
                status: res?.status || "active",
                limitation: res?.limitation || "",
                notes: res?.notes || "",
                spaceType: res?.spaceType?._id || res.spaceType || "",
                fundingSources: Array.isArray(res.fundingSources) ? res.fundingSources.map(item => item._id) : res.fundingSources?._id
                ? [res.fundingSources._id]
                : [],
                equipments: Array.isArray(res.equipments) ? res.equipments.map(item => item._id) : res.equipments?._id
                ? [res.equipments._id]
                : [],
                });
            })
          .finally(() => setLoading(false));
      }
    }, [id]);

    const handleSubmit = async (values, { resetForm }) => {
      const payload = {
        setiDecall: values.setiDecall,
        serviceAreas: values.serviceAreas,
        los: values.los,
        vin: values.vin,
        capacity: values.capacity,
        driverCarNumber: values.driverCarNumber,
        driverCarModel: values.driverCarModel,
        driverCarColor: values.driverCarColor,
        driverCarYear: values.driverCarYear,
        gasCardNumber: values.gasCardNumber,
        bodyType: values.bodyType,
        type: values.type,
        group: values.group,
        fuelType: values.fuelType,
        realOdometer: values.realOdometer,
        status: values.status || "active",
        limitation: values.limitation,
        notes: values.notes,
        spaceType: values.spaceType,
        fundingSources: values.fundingSources,
        equipments: values.equipments,
      };

      console.log("Submitting Payload:", payload);

      try {
        if (id) {
          await fleetService.updateFleetById(id, payload);
        } else {
          await fleetService.createFleet(payload);
        }

        resetForm();
        navigate("/fleets");
      } catch (error) {
        console.error("Error submitting create fleet:", error.response?.data || error);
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
        fleetTypOptions,
        fleetCompanyOptions,
        fuelTypeOptions
    } = useFleetExtras();


    return (
        <>
            <div>
                <h2 className="text-2xl font-semibold pb-6 pt-6">
                    Fleet Information
                </h2>
            </div>
            <Formik
                initialValues={formValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize
            >
                {({ values, handleChange, setFieldValue, isSubmitting }) => (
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
                                        value={serviceAreaOptions.filter((opt) =>
                                            values?.serviceAreas?.includes(opt.value)
                                        )}
                                        onChange={(selected) => {
                                            const selectedValues = selected?.map((opt) => opt.value) || [];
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
                                        value={values.los || ""}  
                                        onChange={(e) => {
                                            const selectedId = e.target.value || ""; 
                                            setFieldValue("los", selectedId); 
                                        }}
                                        >
                                        <option value="">Select Level Of Service</option>
                                        {losOptions?.results?.map((option) => (
                                            <option key={option._id} value={option._id}>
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
                                    value={values.spaceType || ""} 
                                    onChange={(e) => {
                                        const selectedId = e.target.value;
                                        setFieldValue("spaceType", selectedId);
                                    }}
                                    >
                                    <option value="">-- Select Space Type --</option>
                                    {spaceTypeOptions?.results?.map((option) => (
                                        <option key={option._id} value={option._id}>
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
                                        value={equipmentOptions.filter(
                                                (opt) => (values?.equipments || []).includes(opt.value) 
                                        )}
                                        onChange={(selected) => {
                                                const selectedValues = selected?.map((opt) => opt.value) || [];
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
                                        as="select"
                                        name="capacity"
                                        value={values.capacity || ""} 
                                        onChange={(e) => {
                                            const selectedValue = e.target.value || "";
                                            setFieldValue("capacity", selectedValue);
                                        }}
                                        >
                                        <option value="">-- Select Capacity --</option>
                                        {capacityOptions.map((option) => (
                                            <option key={option.value} value={option.title}>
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
                                        value={fundingSourceOptions.filter(
                                            (opt) => (values?.fundingSources || []).includes(opt.value) 
                                        )}
                                        onChange={(selected) => {
                                            const selectedValues = selected?.map((opt) => opt.value) || [];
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
                                    <Label>Fleet Type</Label>
                                    <Select
                                    name="type"
                                    value={values.type || ""} 
                                    onChange={(e) => {
                                        const selectedId = e.target.value;
                                        setFieldValue("type", selectedId);
                                    }}
                                    >
                                    <option value="">-- Select Space Type --</option>
                                    {fleetTypOptions?.map((option) => (
                                        <option key={option._id} value={option._id}>
                                        {option.name}
                                        </option>
                                    ))}
                                    </Select>
                                    <ErrorMessage
                                        name="type"
                                        component="div"
                                        className="text-red-500 text-xs mt-1"
                                    />
                                </Field>
                            </div>
                            <div>
                                <Field>
                                    <Label>Company</Label>
                                    <Select
                                    name="group"
                                    value={values.group || ""} 
                                    onChange={(e) => {
                                        const selectedId = e.target.value;
                                        setFieldValue("group", selectedId);
                                    }}
                                    >
                                    <option value="">-- Select Company --</option>
                                    {fleetCompanyOptions?.map((option) => (
                                        <option key={option._id} value={option._id}>
                                        {option.name}
                                        </option>
                                    ))}
                                    </Select>
                                    <ErrorMessage
                                        name="group"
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
                                    name="fuelType"
                                    value={values.fuelType || ""} 
                                    onChange={(e) => {
                                        const selectedId = e.target.value;
                                        setFieldValue("fuelType", selectedId);
                                    }}
                                    >
                                    <option value="">-- Select Space Type --</option>
                                    {fuelTypeOptions?.map((option) => (
                                        <option key={option._id} value={option._id}>
                                        {option.name}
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
                                    <Label>Current Meter</Label>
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
                                    value={values.status || ""} 
                                    onChange={(e) => {
                                        const selectedValue = e.target.value;
                                        setFieldValue("status", selectedValue); 
                                    }}
                                    >
                                    <option value="">-- Select Status --</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    </Select>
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
                        <div className="col-span-2 flex justify-end pt-6 space-x-3">
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? (
                                <div className="flex items-center space-x-2">
                                    <Spinner size="sm" variant="primary" />
                                    <span>Submitting...</span>
                                </div>
                                ) : (
                                "Submit"
                                )}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </>
    )
}

export default OverviewForm;