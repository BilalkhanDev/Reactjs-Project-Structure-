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
  ["photos", "documents"].forEach((fileKey) => {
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
  const formData = new FormData();

  // Fields NOT allowed in update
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
    "_id"    
  ];

  Object.entries(formValues).forEach(([key, value]) => {
    if (key.startsWith("_") || excludedKeys.includes(key)) return;

    if (value === null || value === undefined || value === "") return;

    if (key === "dueDate") {
      formData.append(key, new Date(value).toISOString());
    } else if (key !== "photos" && key !== "documents") {
      formData.append(key, value);
    }
  });

  // Handle photos & documents arrays
  ["photos", "documents"].forEach((fileKey) => {
    const files = formValues[fileKey];
    if (Array.isArray(files)) {
      files.forEach((file) => {
        if (file) formData.append(fileKey, file);
      });
    }
  });

  return formData;
};




