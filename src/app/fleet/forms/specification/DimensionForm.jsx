import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Spinner from '../../../../theme/components/spinner'
import specificationService from '../../service/specification.service';


const validationSchema = Yup.object({
    width: Yup.string().required('Width is required'),
    height: Yup.string().required('Height is required'),
    length: Yup.string().required('Length is required'),
    interior_vol: Yup.string().required('Interior Volume is required'),
    passenger_vol: Yup.string().required('Passenger Volume is required'),
    cargo_vol: Yup.string().required('Cargo Volume is required'),
    ground_clearance: Yup.string().required('Ground Clearance is required'),
    bed_length: Yup.string().required('Bed Length is required'),
});

export default function DimensionForm({ initialData = {}, fleetId }) {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    width: '',
    height: '',
    length: '',
    interior_vol: '',
    passenger_vol: '',
    cargo_vol: '',
    ground_clearance: '',
    bed_length: '',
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
      dimension: {
        width: values.width,
        height: values.height,
        length: values.length,
        interior_vol: values.interior_vol,
        passenger_vol: values.passenger_vol,
        cargo_vol: values.cargo_vol,
        ground_clearance: values.ground_clearance,
        bed_length: values.bed_length,
      },
    };


    try {
      const resp=  await specificationService.updateSpecification(fleetId, payload);      
      setFormValues(values);
      resetForm();
      navigate(`/fleets/${fleetId}`, { state: { tabIndex: 1 } });
    } catch (error) {
      console.error("Error submitting dimension data:", error);
    }
  };


  return (
    <>
      <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Dimensions</h2>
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
                  <div className='flex gap-1 items-center'>
                    <Label>width</Label>
                    <span className='text-gray-400 font-semibold text-xs'>(mm)</span>
                  </div>
                  <Input
                    type="text"
                    name="width"
                    value={values.width}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="width"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                  <div className='flex gap-1 items-center'>
                    <Label>Height</Label>
                    <span className='text-gray-400 font-semibold text-xs'>(mm)</span>
                  </div>
                  <Input
                    type="text"
                    name="height"
                    value={values.height}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="height"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                  <div className='flex gap-1 items-center'>
                    <Label>Length</Label>
                    <span className='text-gray-400 font-semibold text-xs'>(mm)</span>
                  </div>
                  <Input
                    type="text"
                    name="length"
                    value={values.length}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="length"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                    <Label>Interior Volume</Label>
                  <Input
                    type="text"
                    name="interior_vol"
                    value={values.interior_vol}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="interior_vol"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                    <Label>Passenger Volume</Label>
                  <Input
                    type="text"
                    name="passenger_vol"
                    value={values.passenger_vol}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="passenger_vol"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                    <Label>Passenger Volume</Label>
                  <Input
                    type="text"
                    name="cargo_vol"
                    value={values.cargo_vol}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="cargo_vol"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                    <div className='flex gap-1 items-center'>
                        <Label>Ground Clearance</Label>
                        <span className='text-gray-400 font-semibold text-xs'>(mm)</span>
                  </div>
                  <Input
                    type="text"
                    name="ground_clearance"
                    value={values.ground_clearance}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="ground_clearance"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                  <div className='flex gap-1 items-center'>
                    <Label>Bed Length</Label>
                    <span className='text-gray-400 font-semibold text-xs'>(mm)</span>
                  </div>
                  <Input
                    type="text"
                    name="bed_length"
                    value={values.bed_length}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="bed_length"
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
  );
}
