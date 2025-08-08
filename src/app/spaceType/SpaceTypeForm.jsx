import React from "react";
import { Input } from "components/input";
import { Textarea } from "components/textarea";
import { Button } from "components/button";
import { Field, Label } from "components/fieldset";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from 'components/Spinner'
import { useParams, useNavigate } from "react-router-dom";
import { useEffect,useState } from "react";
import spaceTypeService from "./service/spaceType.service";
import losService from "../levelOfService/service/los.service";

// Validation Schema
const losValidationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  isActive: Yup.string().required("Status is required"),
  description: Yup.string().required("Description is required"),
  los: Yup.string().required("Level Of Service is required"),
  loadTime: Yup.string().required("LoadTime is required"),
  unloadTime: Yup.string().required("Unload Time is required"),
});

const SpaceTypeForm = () => {
   const { spaceTypeId } = useParams();
   const navigate = useNavigate();
   const [loading, setLoading] = useState(!!spaceTypeId);
   const [losList, setLosList] = useState([]);
   const [initialValues, setInitialValues] = useState({
    title: "",
    isActive: "",
    description: "",
    los: "",
    loadTime:"",
    unloadTime: "",
    wnr: ""
  });

  useEffect(() => {
  const fetchLosOptions = async () => {
    try {
      const response = await losService.getLos();
      setLosList(response?.results || []);
    } catch (error) {
      console.error("Failed to fetch LOS Options", error);
    }
  };

  fetchLosOptions();
}, []);


    useEffect(() => {
    const fetchLosData = async () => {
      try {
        const resp = await spaceTypeService.getSpaceTypesById(spaceTypeId)
        setInitialValues({
          title: resp?.title || "",
          isActive: resp?.isActive ? "true" : "false",
          description: resp?.description || "",
          los: resp?.los || "",
          loadTime: resp?.loadTime || "",
          unloadTime: resp?.unloadTime || "",
          wnr:resp.wnr ? "true" : "false",

        });
      } catch (error) {
        console.error("Failed to fetch LOS Details", error);
      } finally {
        setLoading(false);
      }
    };

    if (spaceTypeId) {
      fetchLosData();
    }
  }, [spaceTypeId]);

   const handleSubmit = async (values, { setSubmitting }) => {
    const payload = {
      title: values.title,
      isActive: values.isActive,
      description: values.description,
      los: values.los,
      loadTime: values.loadTime,
      unloadTime: values.unloadTime,
      wnr: values.wnr === "true",
    };

    try {
      if (spaceTypeId) {
        await spaceTypeService.updateSpaceTypes(spaceTypeId, payload);
      } else {
        await spaceTypeService.addSpaceTypes(payload);
      }
      navigate("/spaceType");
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
          initialValues={initialValues}
          validationSchema={losValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, isSubmitting }) => (
            <Form className="p-6 bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">
                {spaceTypeId ? "Edit" : "Add"}
              </h2>
              <div className="grid grid-cols-2 gap-6 mt-6">
                <Field>
                  <Label>Level Of Service</Label>
                  <Select name="los" value={values.los} onChange={handleChange}>
                    <option value="" disabled>
                      Select Level of Service
                    </option>
                    {losList.map((los) => (
                      <option key={los._id} value={los._id}>
                        {los.title}
                      </option>
                    ))}
                  </Select>
                  <ErrorMessage
                    name="los"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>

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

                {/* UnLoad Time */}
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
                <div className="flex flex-col gap-6">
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

                  {/* Description below Status, same width */}
                  <Field>
                    <Label className="font-medium mb-1 block">Description</Label>
                    <Textarea
                      name="description"
                      rows={3}
                      value={values.description}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>

              </div>
              {/* Submit Button */}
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

export default SpaceTypeForm;
