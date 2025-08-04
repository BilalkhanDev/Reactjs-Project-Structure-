import React from "react";
import { Input } from "components/input";
import { Textarea } from "components/textarea";
import { Button } from "components/button";
import { Field, Label } from "components/fieldset";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from 'components/Spinner'

// Validation Schema
const losValidationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  status: Yup.string().required("Status is required"),
  description: Yup.string().required("Description is required"),
  los: Yup.string().required("Level Of Service is required"),
  loadTime: Yup.string().required("LoadTime is required"),
  unloadTime: Yup.string().required("Unload Time is required"),
});

const SpaceTypeForm = () => {
  const initialValues = {
    name: "",
    status: "",
    description: "",
    los: "",
    loadTime:"",
    unloadTime: "",

  };

  const handleSubmit = (values) => {
    const payload = {
      name: values.name,
      status: values.status,
      description: values.description,
      los: values.los,
      loadTime: values.loadTime,
      unloadTime: values.unloadTime,
    };

    console.log("Payload to Submit:", payload);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Add</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={losValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, isSubmitting }) => (
          <Form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                 <Field>
                <Label>Level Of Service</Label>
                <Select
                  name="los"
                  value={values.los}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select Status
                  </option>
                  <option value="">Ambulatory</option>
                  <option value="">WcheelChair</option>
                </Select>
                <ErrorMessage
                  name="los"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
              <Field>
                <Label>Name</Label>
                <Input
                  name="name"
                  placeholder="Enter Name"
                  value={values.name}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
              <Field>
                <Label>Load Time</Label>
                <Input
                  name="loadTime"
                  placeholder="Enter LoadTime"
                  value={values.loadTime}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="loadTime"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
               <Field>
                <Label>UnLoad Time</Label>
                <Input
                  name="unloadTime"
                  placeholder="Enter Unload Time"
                  value={values.unloadTime}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="unloadTime"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
              <Field>
                <Label>Status</Label>
                <Select
                  name="status"
                  value={values.status}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select Status
                  </option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Select>
                <ErrorMessage
                  name="status"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
              <div className="col-span-1">
                <Field>
                  <Label>Description</Label>
                  <Textarea
                    name="description"
                    placeholder="Enter Description"
                    value={values.description}
                    onChange={handleChange}
                    rows={2}
                  />
                  <ErrorMessage
                    name="description"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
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
    </div>
  );
};

export default SpaceTypeForm;
