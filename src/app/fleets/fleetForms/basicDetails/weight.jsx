import React from 'react'
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';

export default function Weight() {
   const initialValues = {
          curbWeight: '',
          grossVehicleWeightRating: '',
    };
    
    const handleSubmit = (values, { resetForm }) => {
        console.log("Form Submitted:", values);
        resetForm();
    };

    const validationSchema = Yup.object({
    curbWeight: Yup.string().required('Curb Weight is required'),
    grossVehicleWeightRating: Yup.string().required('Gross Vehicle Weight Rating is required'),
    });
    
    return (
    <>
        <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Weight</h2>
        </div>

        <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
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
                    name="grossVehicleWeightRating"
                    value={values.grossVehicleWeightRating}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="grossVehicleWeightRating"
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
    );
}
