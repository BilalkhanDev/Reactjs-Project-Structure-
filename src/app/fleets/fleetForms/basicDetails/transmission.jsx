import React from "react";
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Select } from "../../../../components/select";
import { Formik, Form, ErrorMessage } from 'formik';
import { transmissionTypes, capitalize } from "../../../common/extras";
import * as Yup from 'yup';

const validationSchema = Yup.object({
  transmissionSummary: Yup.string().required('Transmission Summary is required'),
  transmissionBrand: Yup.string().required('Transmission Brand is required'),
  transmissionType: Yup.string().required('Transmission Type is required'),
  transmissionGears: Yup.string().required('Transmission Gears are required'),
});

const Transmission = ({ isEdit = false, initialData = {}, onClose }) => {
  const initialValues = {
    transmissionSummary: initialData?.transmissionSummary || '',
    transmissionBrand: initialData?.transmissionBrand || '',
    transmissionType: initialData?.transmissionType || '',
    transmissionGears: initialData?.transmissionGears || '',
  };

  const handleSubmit = (values, { resetForm }) => {
    console.log("Submitted:", values);
    resetForm();
    onClose?.(); 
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
        enableReinitialize={true}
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
                    as="select" 
                    name="transmissionType"
                    value={values.transmissionType}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Transmission Type --</option>
                    {transmissionTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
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
                  <Input
                    type="number"
                    name="transmissionGears"
                    value={values.transmissionGears}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="transmissionGears"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <Button type="submit">{isEdit ? "Update" : "Submit"}</Button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default Transmission;
