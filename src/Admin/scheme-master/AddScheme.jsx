import React, { useEffect, useState } from "react";
import axios from "axios";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

function AddScheme() {
  const base_url=import.meta.env.VITE_BASE_URL;
  const [schemeData, setSchemeData] = useState({
    amc: {
      amcId:"",
    },
    schemeCode: "",
    schemeName: "",
    isinCode: "",
  });

  // Fetch AMC data from the API
  const [amcs, setAmcs] = useState([]);

  useEffect(() => {
    const fetchAmcs = async () => {
      try {
        const response = await axios.get(`${base_url}/api/amcs`); // Replace with your actual API endpoint
        if (response.status === 200) {
          setAmcs(response.data); // Assuming response.data contains the list of AMCs
        }
      } catch (error) {
        console.error("Error fetching AMCs:", error);
        alert("Failed to fetch AMC data. Please try again later.");
      }
    };

    fetchAmcs();
  }, []);
  console.log(amcs)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSchemeData((prevData) => ({
      ...prevData,
      [name]: value.toUpperCase(),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${base_url}/api/schemes`, schemeData); // Replace with your actual API endpoint
      if (response.status === 200) {
        alert("Scheme added successfully");
        setSchemeData({
          amc: {
            amcId:"",
          },
          schemeCode: "",
          schemeName: "",
          isinCode: "",
        });
      }
    } catch (error) {
      console.error("Error adding scheme:", error);
      alert("Failed to add scheme. Please try again later.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-3xl font-semibold text-center mb-6 text-black">
        Add Scheme
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
        {/* AMC Select */}
        <div className="flex flex-col col-span-2">
          <Label htmlFor="amc_id" className="text-sm font-medium text-black mb-2">
            Select AMC
          </Label>
          <Select
            value={schemeData.amcId}
            onValueChange={(value) =>
              setSchemeData((prev) => ({ ...prev, amc:{amcId:value} }))
            }
          >
            <SelectTrigger className="w-full text-black">
              <SelectValue placeholder="Select AMC" />
            </SelectTrigger>
            <SelectContent className="bg-white text-black">
              {amcs.map((amc) => (
                <SelectItem key={amc.amcId} value={amc.amcId}>
                  {amc.amcName} ({amc.amcCode})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Scheme Code */}
        <div className="flex flex-col">
          <Label htmlFor="scheme_code" className="text-sm font-medium text-black mb-2">
            Scheme Code
          </Label>
          <Input
            type="text"
            id="scheme_code"
            name="schemeCode"
            value={schemeData.schemeCode}
            onChange={handleChange}
            maxLength={20}
            required
            className="text-black"
          />
        </div>

        {/* Scheme Name */}
        <div className="flex flex-col">
          <Label htmlFor="scheme_name" className="text-sm font-medium text-black mb-2">
            Scheme Name
          </Label>
          <Input
            type="text"
            id="scheme_name"
            name="schemeName"
            value={schemeData.schemeName}
            onChange={handleChange}
            required
            className="text-black"
          />
        </div>

        {/* ISIN Code */}
        <div className="flex flex-col col-span-2">
          <Label htmlFor="isin_code" className="text-sm font-medium text-black mb-2">
            ISIN Code
          </Label>
          <Input
            type="text"
            id="isin_code"
            name="isinCode"
            value={schemeData.isinCode}
            onChange={handleChange}
            maxLength={12}
            required
            className="text-black"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end col-span-2">
          <Button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-md">
            Add Scheme
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AddScheme;
