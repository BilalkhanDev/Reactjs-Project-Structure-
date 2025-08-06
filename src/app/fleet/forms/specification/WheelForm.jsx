import React , { useState, useEffect }from "react";
import { Field, Label } from 'components/fieldset'
import { Input } from 'components/input'
import { Button } from 'components/button'
import { Select } from "components/select";
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from "react-router";
import { driverTypes, brakeSystems } from "../../../../constant";
import { capitalize } from "utils";
import Spinner from '../../../../theme/components/spinner'
import specificationService from "../../service/specification.service";



const validationSchema = Yup.object({
    driveType: Yup.string().required('Drive Type is required'),
    brakeSystem: Yup.string().required('Brake System is required'),
    frontTrackWidth: Yup.string().required('Front Track Width is required'),
    rearTrackWidth: Yup.string().required('Rear Track Width is required'),
    wheelbase: Yup.string().required('Wheel Base is required'),
    frontWheelDiameter: Yup.string().required('Front Wheel Diameter is required'),
    rearWheelDiameter: Yup.string().required('Rear Wheel Diameter is required'),
    rearAxle: Yup.string().required('Rear Axle is required'),
    frontTireType: Yup.string().required('Front Tire Type is required'),
    frontTirePSI: Yup.string().required('Front Tire PSI is required'),
    rearTireType: Yup.string().required('Rear Tire Type is required'),
    rearTirePSI: Yup.string().required('Rear Tire PSI is required'),
});

const WheelForm = ({ initialData = {}, fleetId }) => {
    const navigate = useNavigate();

    const [formValues, setFormValues] = useState({
        driveType: '',
        brakeSystem: '',
        frontTrackWidth: '',
        rearTrackWidth: '',
        wheelbase: '',
        frontWheelDiameter: '',
        rearWheelDiameter: '',
        rearAxle: '',
        frontTireType: '',
        frontTirePSI: '',
        rearTireType: '',
        rearTirePSI: ''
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
      wheel: {
        driveType: values.driveType,
        brakeSystem: values.brakeSystem,
        frontTrackWidth: values.frontTrackWidth,
        rearTrackWidth: values.rearTrackWidth,
        wheelbase: values.wheelbase,
        frontWheelDiameter: values.frontWheelDiameter,
        rearWheelDiameter: values.rearWheelDiameter,
        rearAxle: values.rearAxle,
        frontTireType: values.frontTireType,
        frontTirePSI: values.frontTirePSI,
        rearTireType: values.rearTireType,
        rearTirePSI: values.rearTirePSI,
      },
    };


    try {
        const resp=  await specificationService.updateSpecification(fleetId, payload);      
        setFormValues(values);
        resetForm();
        navigate(`/fleets/${fleetId}`, { state: { tabIndex: 1 } });
        } catch (error) {
        console.error("Error submitting weight data:", error);
        }
    };

    return (
        <>
            <div>
            <h2 className="text-2xl font-semibold pb-6 pt-6">Wheels And Tires</h2>
            </div>
            <Formik
                    initialValues={formValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
            >
            {({ values, handleChange, isSubmitting }) => (
            <Form>
                <div className="grid grid-cols-2 gap-4">
                <div>
                <Field>
                    <Label>Drive Type</Label>
                    <Select
                    as="select" 
                    name="driveType"
                    value={values.driveType}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Driver Type --</option>
                    {driverTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
                    </Select>
                    <ErrorMessage
                        name="driveType"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </Field>
                </div>
                <div>
                    <Field>
                        <Label>Break System</Label>
                        <Select
                        as="select" 
                        name="brakeSystem"
                        value={values.brakeSystem}
                        onChange={handleChange}
                        >
                        <option value="">-- Select Brake System --</option>
                        {brakeSystems.map((option) => (
                            <option key={option.value} value={option.value}>
                            {capitalize(option.label)}
                            </option>
                        ))}
                        </Select>
                        <ErrorMessage
                        name="brakeSystem"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Track Width</Label>
                        <Input
                        type="number"
                        name="frontTrackWidth"
                        value={values.frontTrackWidth}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="frontTrackWidth"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Track Width</Label>
                        <Input
                        type="number"
                        name="rearTrackWidth"
                        value={values.rearTrackWidth}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="rearTrackWidth"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Wheel Base</Label>
                        <Input
                        type="number"
                        name="wheelbase"
                        value={values.wheelbase}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="wheelbase"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Wheel Diameter</Label>
                        <Input
                        type="text"
                        name="frontWheelDiameter"
                        value={values.frontWheelDiameter}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="frontWheelDiameter"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Wheel Diameter</Label>
                        <Input
                        type="text"
                        name="rearWheelDiameter"
                        value={values.rearWheelDiameter}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="rearWheelDiameter"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Axle</Label>
                        <Input
                        type="text"
                        name="rearAxle"
                        value={values.rearAxle}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="rearAxle"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Tire Type</Label>
                        <Input
                        type="text"
                        name="frontTireType"
                        value={values.frontTireType}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="frontTireType"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Front Tire PSI</Label>
                        <Input
                        type="number"
                        name="frontTirePSI"
                        value={values.frontTirePSI}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="frontTirePSI"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Tire Type</Label>
                        <Input
                        type="text"
                        name="rearTireType"
                        value={values.rearTireType}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="rearTireType"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                </div>
                <div>
                    <Field>
                        <Label>Rear Tire PSI</Label>
                        <Input
                        type="number"
                        name="rearTirePSI"
                        value={values.rearTirePSI}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="rearTirePSI"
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

export default WheelForm;