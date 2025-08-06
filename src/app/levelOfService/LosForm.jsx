import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Input } from "components/input";
import { Textarea } from "components/textarea";
import { Button } from "components/button";
import { Field, Label } from "components/fieldset";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from "components/Spinner";
import losService from "./service/los.service";

// Validation Schema
const losValidationSchema = Yup.object({
  title: Yup.string().required("Name is required"),
  isActive: Yup.string().required("Status is required"),
  description: Yup.string().required("Description is required"),
});

const LosForm = () => {
  const { losId } = useParams();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState({
    title: "",
    isActive: "",
    description: "",
  });
  const [loading, setLoading] = useState(!!losId);

  useEffect(() => {
    const fetchLosData = async () => {
      try {
        const resp = await losService.getLosById(losId);
        setInitialValues({
          title: resp?.title || "",
          isActive: resp?.isActive ? "true" : "false",
          description: resp?.description || "",
        });
      } catch (error) {
        console.error("Failed to fetch LOS Details", error);
      } finally {
        setLoading(false);
      }
    };

    if (losId) {
      fetchLosData();
    }
  }, [losId]);

  const handleSubmit = async (values, { setSubmitting }) => {
    const payload = {
      title: values.title,
      isActive: values.isActive === "true",
      description: values.description,
    };

    try {
      if (losId) {
        await losService.updateLos(losId, payload);
      } else {
        await losService.addLos(payload);
      }
      navigate("/los");
    } catch (error) {
      console.error("Submit Error", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>

      {loading ? (
        <Spinner />
      ) : (
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={losValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, isSubmitting }) => (
            <Form className="max-w-4xl p-6 bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">
                {losId ? "Edit" : "Add"}
              </h2>
              <div className="grid grid-cols-2 gap-6 mt-6">
                <Field>
                  <Label>Title</Label>
                  <Input
                    name="title"
                    placeholder="Enter Name"
                    value={values.title}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="title"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>

                <Field>
                  <Label>Status</Label>
                  <Select
                    name="isActive"
                    value={values.isActive}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Status
                    </option>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </Select>
                  <ErrorMessage
                    name="isActive"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

                <div className="mt-6">
                  <Field>
                    <Label>Description</Label>
                    <Textarea
                      name="description"
                      placeholder="Enter Description"
                      value={values.description}
                      onChange={handleChange}
                      rows={3}
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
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
      )}
    </div>
  );
};

export default LosForm;
