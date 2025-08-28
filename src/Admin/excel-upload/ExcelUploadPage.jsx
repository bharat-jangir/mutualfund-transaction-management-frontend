import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Spinner from "@/components/ui/Spinner";

function ExcelUploadPage() {
  const [fileName, setFileName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [file, setFile] = useState(null);

  const handleFileUpload = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setFileName(selectedFile.name);
  };

  const handleSubmit = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/transactions/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const result = await response.text();
        alert("Data uploaded successfully!\n" + result);
        handleClearData();
      } else {
        const errorText = await response.text();
        alert("Failed to upload data.\n" + errorText);
      }
    } catch (error) {
      alert("An error occurred while uploading:\n" + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearData = () => {
    setFile(null);
    setFileName("");
    setIsLoading(false);
    document.getElementById("fileInput").value = "";
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white p-8 shadow-lg rounded-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-black">
          Excel File Upload
        </h1>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload your Excel File (.xlsx or .xls)
          </label>
          <Input
            id="fileInput"
            type="file"
            accept=".xlsx, .xls"
            onChange={handleFileUpload}
            className="w-full"
            style={{ border: "2px solid blue", color: "black" }}
          />
        </div>

        {isLoading && (
          <div className="flex justify-center mb-4">
            <Spinner size="lg" />
          </div>
        )}

        {fileName && !isLoading && (
          <div className="mb-4">
            <p className="text-sm text-gray-600">Selected File: {fileName}</p>
          </div>
        )}

        {file && !isLoading && (
          <div className="flex space-x-4">
            <Button
              onClick={handleSubmit}
              className="bg-green-600 text-white px-6 py-2"
            >
              Submit Data
            </Button>
            <Button
              onClick={handleClearData}
              className="bg-red-600 text-white px-6 py-2"
            >
              Clear
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExcelUploadPage;
