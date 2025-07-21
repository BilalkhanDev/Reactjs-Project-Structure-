import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import FleetService from "../../../../services/fleetService/index.js";
import * as Yup from 'yup';

export default function Weight({  isEdit = false, initialData = {}, fleetId }) {
    const navigate = useNavigate();

    const [formValues, setFormValues] = useState({
        curbWeight: initialData?.curbWeight || '',
        grossRating: initialData?.grossRating || '',
    });

    const handleSubmit = async (values, { resetForm }) => {
        const payload = {
            weight: {
            curbWeight: values.curbWeight,
            grossRating: values.grossRating,
            },
        };

        try {
            await FleetService.addWeight(fleetId, payload);
            console.log("Submitted:", payload);

            
            setFormValues({
            curbWeight: values.curbWeight,
            grossRating: values.grossRating,
            });

           
            resetForm({ values });
            navigate(`/fleets/${fleetId}`);
            
        } catch (error) {
            console.error("Error submitting weight data:", error);
        }
    };



    const validationSchema = Yup.object({
    curbWeight: Yup.string().required('Curb Weight is required'),
    grossRating: Yup.string().required('Gross Vehicle Weight Rating is required'),
    });
    
    return (
    <>
        <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Weight</h2>
        </div>

        <Formik
            initialValues={formValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize={false}
        >
        {({ values, handleChange }) => (
            <Form>
            <div className="grid grid-cols-2 gap-4">
                {/* curb weight */}
                <div>   
                <Field>
                    <Label>Curb Weight</Label>
                    <Input
                    type="text"
                    name="curbWeight"
                    value={values.curbWeight}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="curbWeight"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
                </div>

                {/* gross vehicle weight rating */}
                <div>
                <Field>
                    <Label>Gross Vehicle Weight Rating</Label>
                    <Input
                    type="text"
                    name="grossRating"
                    value={values.grossRating}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="grossRating"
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
    );
}
