import React, { useEffect, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import { PhotoIcon, DocumentIcon, XMarkIcon } from "@heroicons/react/24/outline";

const VITE_ASSET_URL = import.meta.env.VITE_ASSEST_URL;

const FileUpload = ({ setFieldValue, files = [], fieldName, accept, validateField }) => {
  const [error, setError] = useState("");

  const onDrop = (acceptedFiles) => {
    const totalFiles = files.length + acceptedFiles.length;
    if (totalFiles > 3) {
      setError("No more than 3 documents allowed.");
      return;
    }

    const updatedFiles = [...files, ...acceptedFiles];
    setFieldValue(fieldName, updatedFiles);
    setError(""); // Clear error if within limit
    validateField && validateField(fieldName); // Re-validate Formik field if available
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    accept,
  });

  const previews = useMemo(() => {
    return files.map((file) => {
      if (typeof file === "string" || file?.url) {
        const url = typeof file === "string" ? file : file.url;
        const name = file?.originalname || file?.name || url;
        return {
          preview: `${VITE_ASSET_URL}${url}`,
          name,
          isNew: false,
          raw: file,
          type: name.split(".").pop().toLowerCase(),
        };
      } else if (file instanceof File) {
        return {
          preview: URL.createObjectURL(file),
          name: file.name,
          isNew: true,
          raw: file,
          type: file.type,
        };
      }
      return null;
    }).filter(Boolean);
  }, [files]);

  useEffect(() => {
    return () => {
      previews.forEach((file) => {
        if (file.isNew && file.type.startsWith("image/")) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [previews]);

  const handleRemove = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFieldValue(fieldName, updatedFiles);
    validateField && validateField(fieldName); // Re-validate after remove
    setError("");  // Clear error if files now below limit
  };

  const isImage = (type) => type.startsWith("image/") || ["jpg", "jpeg", "png", "gif", "webp"].includes(type);

  return (
    <div>
      <div
        {...getRootProps()}
        className="mt-2 flex justify-center items-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10 cursor-pointer h-40"
      >
        <input {...getInputProps()} />
        <div className="text-center w-full">
          <PhotoIcon aria-hidden="true" className="mx-auto size-12 text-gray-300" />
            <div className="mt-4 flex justify-center text-sm text-gray-600">
              <p className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 hover:text-indigo-500">
                {isDragActive ? "Drop the files here..." : "Upload a file"}
              </p>
            </div>
        </div>
      </div>
        <div className="mt-2 flex flex-wrap gap-2">
              {previews.map((file, index) => (
                <div
                  key={index}
                  className="relative size-20 border border-gray-300 rounded-md overflow-hidden flex items-center justify-center"
                >
                  {isImage(file.type) ? (
                    <img
                      src={file.preview}
                      alt={file.name}
                      className="object-scale-down w-full h-full p-2"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-xs">
                      <DocumentIcon className="h-8 w-8 text-gray-400" />
                      <span className="truncate">{file.name.slice(0, 6)}...</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(index);
                    }}
                    className="absolute top-0 right-0 bg-white text-gray-600 rounded-full p-0.5 hover:text-red-600"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

      {/* Custom Error Message */}
      {error && (
        <div className="text-red-500 text-xs mt-1">{error}</div>
      )}
    </div>
  );
};

export default FileUpload;
