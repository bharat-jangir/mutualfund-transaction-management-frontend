import React, { useState } from "react";
import axios from "axios";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function AddClient() {
  const [clientData, setClientData] = useState({
    name: "",
    dob: "",
    pan: "",
    taxStatus: "INDIVIDUAL",
    mobile: "",
    email: "",
    address: "",
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setClientData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/clients", clientData);
      if (response.status === 200) {
        alert("Client added successfully");
        setClientData({
          name: "",
          dob: "",
          pan: "",
          taxStatus: "INDIVIDUAL",
          mobile: "",
          email: "",
          address: "",
          isActive: true,
        });
      }
    } catch (error) {
      console.error("Error adding client:", error);
      alert("Failed to add client. Please try again later.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-white via-red-100 to-gray-100 shadow-lg rounded-2xl border border-gray-200">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Add New Client
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Name */}
        <div>
          <Label htmlFor="name" className="text-sm text-gray-700 mb-1 block">
            Name
          </Label>
          <Input
            id="name"
            name="name"
            value={clientData.name}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 text-black placeholder:text-gray-400"
            placeholder="John Doe"
          />
        </div>

        {/* Date of Birth */}
        <div>
          <Label htmlFor="dob" className="text-sm text-gray-700 mb-1 block">
            Date of Birth
          </Label>
          <Input
            type="date"
            id="dob"
            name="dob"
            value={clientData.dob}
            onChange={handleChange}
            required
            className="border shadow-2xl border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 text-black "
          />
        </div>

        {/* PAN */}
        <div>
          <Label htmlFor="pan" className="text-sm text-gray-700 mb-1 block">
            PAN
          </Label>
          <Input
            id="pan"
            name="pan"
            value={clientData.pan}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 text-black placeholder:text-gray-400"
            placeholder="ABCDE1234F"
          />
        </div>

        {/* Tax Status */}
        <div>
          <Label
            htmlFor="tax_status"
            className="text-sm text-gray-700 mb-1 block"
          >
            Tax Status
          </Label>
          <Select
            value={clientData.tax_status}
            onValueChange={(value) =>
              setClientData((prevData) => ({
                ...prevData,
                tax_status: value,
              }))
            }
          >
            <SelectTrigger className="w-full border border-gray-300 rounded-md shadow-sm text-black">
              <SelectValue
                placeholder="Select tax status"
                className="text-black"
              />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="INDIVIDUAL" className="text-black">
                Individual
              </SelectItem>
              <SelectItem value="PROPRITOR" className="text-black">
                Proprietor
              </SelectItem>
              <SelectItem value="HUF" className="text-black">
                HUF
              </SelectItem>
              <SelectItem value="COMPANY" className="text-black">
                Company
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Mobile */}
        <div>
          <Label htmlFor="mobile" className="text-sm text-gray-700 mb-1 block">
            Mobile
          </Label>
          <Input
            id="mobile"
            name="mobile"
            value={clientData.mobile}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 text-black placeholder:text-gray-400"
            placeholder="9876543210"
          />
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email" className="text-sm text-gray-700 mb-1 block">
            Email
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            value={clientData.email}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 text-black placeholder:text-gray-400"
            placeholder="john@example.com"
          />
        </div>

        {/* Address */}
        <div className="col-span-1 md:col-span-2">
          <Label htmlFor="address" className="text-sm text-gray-700 mb-1 block">
            Address
          </Label>
          <Textarea
            id="address"
            name="address"
            value={clientData.address}
            onChange={handleChange}
            rows={3}
            placeholder="123, Main Street, City"
            className="border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 text-black placeholder:text-gray-400"
          />
        </div>

        {/* Is Active */}
        <div className="flex items-center col-span-1 md:col-span-2">
          <Checkbox
            id="is_active"
            checked={clientData.is_active}
            onCheckedChange={(checked) =>
              setClientData((prevData) => ({
                ...prevData,
                is_active: !!checked,
              }))
            }
            className="mr-2 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 bg-white border-gray-300"
          />

          <Label htmlFor="is_active" className="text-sm font-medium text-black">
            Is Active
          </Label>
        </div>

        {/* Submit */}
        <div className="col-span-1 md:col-span-2 flex justify-end">
          <Button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-shadow shadow-md"
          >
            Add Client
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AddClient;
