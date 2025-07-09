import React from "react";
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Select } from "../../../../components/select";
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  transmissionSummary: Yup.string().required('Transmission Summary is required'),
  transmissionBrand: Yup.string().required('Transmission Brand is required'),
  transmissionType: Yup.string().required('Transmission Type is required'),
  transmissionGears: Yup.string().required('Transmission Gears are required'),
});

const Transmission = () => {
  const initialValues = {
    transmissionSummary: '',
    transmissionBrand: '',
    transmissionType: '',
    transmissionGears: '',
  };

  const handleSubmit = (values) => {
    console.log("Form Submitted:", values);
  };

  return (
    <>
      <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Transmissions</h2>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange }) => (
          <Form>
            <div className="grid grid-cols-2 gap-4">
              {/* Transmission Summary */}
              <div>
                <Field>
                  <Label>Transmission Summary</Label>
                  <Input
                    type="text"
                    name="transmissionSummary"
                    value={values.transmissionSummary}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="transmissionSummary"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              {/* Transmission Brand */}
              <div>
                <Field>
                  <Label>Transmission Brand</Label>
                  <Input
                    type="text"
                    name="transmissionBrand"
                    value={values.transmissionBrand}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="transmissionBrand"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              {/* Transmission Type */}
              <div>
                <Field>
                  <Label>Transmission Type</Label>
                  <Select
                    name="transmissionType"
                    value={values.transmissionType}
                    onChange={handleChange}
                  >
                    <option value="">-- Select Type --</option>
                    <option value="manual">Manual</option>
                    <option value="automatic">Automatic</option>
                  </Select>
                  <ErrorMessage
                    name="transmissionType"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              {/* Transmission Gears */}
              <div>
                <Field>
                  <Label>Transmission Gears</Label>
                  <Select
                    name="transmissionGears"
                    value={values.transmissionGears}
                    onChange={handleChange}
                  >
                    <option value="">-- Select Gears --</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                  </Select>
                  <ErrorMessage
                    name="transmissionGears"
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
};

export default Transmission;
