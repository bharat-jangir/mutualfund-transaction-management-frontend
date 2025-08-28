import React, { useState } from "react";
import axios from "axios";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function AddAmc() {
  const base_url = import.meta.env.VITE_BASE_URL;

  console.log(base_url)
  const [amcData, setAmcData] = useState({
    amcCode: "",
    amcName: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAmcData((prevData) => ({
      ...prevData,
      [name]: value.toUpperCase(), // ensure code is uppercase
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${base_url}/api/amcs`, amcData);
      if (response.status === 200) {
        alert("AMC added successfully");
        setAmcData({
          amcCode: "",
          amcName: "",
        });
      }
    } catch (error) {
      console.error("Error adding AMC:", error);
      alert("Failed to add AMC. Please try again later.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-3xl font-semibold text-center mb-6 text-black">
        Add AMC
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
        {/* AMC Code */}
        <div className="flex flex-col">
          <Label htmlFor="amc_code" className="text-sm font-medium text-black mb-2">
            AMC Code (max 5 chars)
          </Label>
          <Input
            type="text"
            id="amc_code"
            name="amcCode"
            value={amcData.amcCode}
            onChange={handleChange}
            maxLength={5}
            required
            className="text-black"
          />
        </div>

        {/* AMC Name */}
        <div className="flex flex-col">
          <Label htmlFor="amc_name" className="text-sm font-medium text-black mb-2">
            AMC Name
          </Label>
          <Input
            type="text"
            id="amc_name"
            name="amcName"
            value={amcData.amcName}
            onChange={handleChange}
            required
            className="text-black"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-md">
            Add AMC
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AddAmc;
