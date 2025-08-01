// src/utils/utility.js

export const filterFormData = (formValues) => {
  const formData = new FormData();
  const excludedKeys = ["id", "createdAt", "updatedAt", "fleetId","issues"];
  Object.entries(formValues).forEach(([key, value]) => {
    if (key.startsWith("_") || excludedKeys.includes(key)) return;

    if (value === null || value === undefined || value === "") return;

    if (key === "startDate" || key === "completionDate") {
      formData.append(key, new Date(value).toISOString());
    }
    else if (key !== "photos" && key !== "documents") {
      formData.append(key, value);
    }
  });
  ["documents"].forEach((fileKey) => {
    const files = formValues[fileKey];
    if (Array.isArray(files)) {
      files.forEach((file) => {
        if (file) formData.append(fileKey, file);
      });
    }
  });

  return formData;
};


export const filterUpdateFields = (formValues) => {
  const excludedKeys = [
    "fleetId",
    "serviceId",
    "priority",
    "reportedDate",
    "reportedBy",
    "primaryMeter",
    "primaryMeterDue",
    "createdAt",
    "updatedAt",
    "void",
    "_id",
    "photoes"
  ];

  const filteredValues = {};

  Object.entries(formValues).forEach(([key, value]) => {
    if (excludedKeys.includes(key) || key.startsWith("_")) return;
    if (value === null || value === undefined || value === "") return;

    filteredValues[key] = value;
  });

  return filteredValues;
};

//filter meta fields 
export const stripMetaFields = (data, fieldsToRemove = ['_id', 'createdAt', 'updatedAt', '__v']) => {
  const cleaned = {};

  Object.entries(data).forEach(([key, value]) => {
    if (!fieldsToRemove.includes(key)) {
      cleaned[key] = value;
    }
  });

  return cleaned;
};
