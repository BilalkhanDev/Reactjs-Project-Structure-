import React, { useState, useEffect } from "react";
import { Input } from "components/input";
import { Textarea } from "components/textarea";
import { Button } from "components/button";
import { Field, Label } from "components/fieldset";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from "components/Spinner";
import ServiceTaskService from "./service/serviceTask.service";
import { useParams, useNavigate } from "react-router-dom";

// Validation Schema
const losValidationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  // maintanceCategories: Yup.object({
  //   categoryCode: Yup.string().required("Category Code is required"),
  //   systemCode: Yup.string().required("System Code is required"),
  //   assemblyCode: Yup.string().required("Assembly Code is required"),
  //   reasonToRepair: Yup.string().required("Reason For Repair is required"),
  // }),
});


const ServiceTaskForm = () => {
const [loading, setLoading] = useState(false); 

const [categoryCodes, setCategoryCodes] = useState([]);
const [systemCodes, setSystemCodes] = useState([]);
const [assemblyCodes, setAssemblyCodes] = useState([]);
const [reasonCodes, setReasonCodes] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState({
    title: "",
    description: "",
    isActive: true,
    maintanceCategories: {
      categoryCode: null,
      systemCode: null,
      assemblyCode: null,
      reasonToRepair: null,
    },
  });

  // Load dropdown data
  useEffect(() => {
    ServiceTaskService.getCategoryCode().then(setCategoryCodes);
    ServiceTaskService.getReasonCode().then(setReasonCodes);
  }, []);


  useEffect(() => {
  loadServiceTask(id);
}, [id]);

const loadServiceTask = async (taskId) => {
  if (taskId) {
    setLoading(true);
    try {
      const data = await ServiceTaskService.getServiceTaskById(taskId);

      // Preload system codes
      if (data?.maintanceCategories?.categoryCode) {
        const systems = await ServiceTaskService.getSystemCode(
          data.maintanceCategories.categoryCode
        );
        setSystemCodes(systems);
      }

      // Preload assembly codes
      if (data?.maintanceCategories?.systemCode) {
        const assemblies = await ServiceTaskService.getasemblyCode(
          data.maintanceCategories.systemCode
        );
        setAssemblyCodes(assemblies);
      }

      // Set initial form values
      setInitialValues({
        title: data.title || "",
        description: data.description || "",
        isActive: data.isActive ?? true,
        maintanceCategories: {
          categoryCode: data?.maintanceCategories?.categoryCode || "",
          systemCode: data?.maintanceCategories?.systemCode || "",
          assemblyCode: data?.maintanceCategories?.assemblyCode || "",
          reasonToRepair: data?.maintanceCategories?.reasonToRepair || "",
        },
      });
    } catch (error) {
      console.error(" Error loading service task:", error);
    } finally {
      setLoading(false);
    }
  }
};


  // Handle category change → fetch system codes
  const handleCategoryChange = async (categoryId, setFieldValue) => {
    setFieldValue("maintanceCategories.categoryCode", categoryId);
    setFieldValue("maintanceCategories.systemCode", "");
    setFieldValue("maintanceCategories.assemblyCode", "");
    setSystemCodes([]);
    setAssemblyCodes([]);

    if (categoryId) {
      const systems = await ServiceTaskService.getSystemCode(categoryId);
      setSystemCodes(systems);
    }
  };

  // Handle system change → fetch assembly codes
  const handleSystemChange = async (systemId, setFieldValue) => {
    setFieldValue("maintanceCategories.systemCode", systemId);
    setFieldValue("maintanceCategories.assemblyCode", "");
    setAssemblyCodes([]);

    if (systemId) {
      const assemblies = await ServiceTaskService.getasemblyCode(systemId);
      setAssemblyCodes(assemblies);
    }
  };

  if (loading || !initialValues) return <Spinner />;

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={losValidationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          setLoading(true);
          if (id) {
            // ✅ Update mode
            await ServiceTaskService.updateServiceTask(id, values);
          } else {
            // ✅ Add mode
            await ServiceTaskService.addServiceTask(values);
          }
          navigate("/service");
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
          setSubmitting(false);
        }
      }}
    >
      {({ values, handleChange, setFieldValue, isSubmitting }) => (
        <Form className="p-6 bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
          <h2 className="text-2xl font-bold mb-6">{id ? "Edit" : "Add"}</h2>

          {/* Title + Description */}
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
                <option value={true}>Active</option>
                <option value={false}>Inactive</option>
              </Select>
              <ErrorMessage
                name="isActive"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>

            <Field>
              <Label>Description</Label>
              <Textarea
                name="description"
                rows={1}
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

          {/* Maintenance Categorization */}
          <h2 className="text-2xl font-bold mt-8 mb-6">
            Maintenance Categorization
          </h2>

          <div className="grid grid-cols-2 gap-6">
            {/* Category Code */}
            <Field>
              <Label>Category Code</Label>
              <Select
                name="maintanceCategories.categoryCode"
                value={values.maintanceCategories.categoryCode}
                onChange={(e) =>
                  handleCategoryChange(e.target.value, setFieldValue)
                }
              >
                <option value="">Select Category Code</option>
                {categoryCodes.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </Select>
            </Field>

            {/* System Code */}
            <Field>
              <Label>System Code</Label>
              <Select
                name="maintanceCategories.systemCode"
                value={values.maintanceCategories.systemCode}
                onChange={(e) =>
                  handleSystemChange(e.target.value, setFieldValue)
                }
                disabled={!values.maintanceCategories.categoryCode}
              >
                <option value="">Select System Code</option>
                {systemCodes.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </Select>
            </Field>

            {/* Assembly Code */}
            <Field>
              <Label>Assembly Code</Label>
              <Select
                name="maintanceCategories.assemblyCode"
                value={values.maintanceCategories.assemblyCode}
                onChange={handleChange}
                disabled={!values.maintanceCategories.systemCode}
              >
                <option value="">Select Assembly Code</option>
                {assemblyCodes.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </Select>
            </Field>

            {/* Reason */}
            <Field>
              <Label>Reason For Repair Code</Label>
              <Select
                name="maintanceCategories.reasonToRepair"
                value={values.maintanceCategories.reasonToRepair}
                onChange={handleChange}
              >
                <option value="">Select Reason For Repair</option>
                {reasonCodes.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-2 pt-6">
            <Button type="submit" disabled={isSubmitting || loading}>
              {isSubmitting || loading ? "Saving..." : id ? "Update" : "Submit"}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ServiceTaskForm;
