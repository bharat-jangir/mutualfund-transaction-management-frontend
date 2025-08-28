import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";

function AllSchemeManager() {
  const [schemes, setSchemes] = useState([]);
  const [amcs, setAmcs] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const base_url = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetchSchemes();
    fetchAmcs();
  }, []);

  const fetchSchemes = async () => {
    try {
      const response = await axios.get(`${base_url}/api/schemes`);
      setSchemes(response.data);
    } catch (error) {
      console.error("Error fetching schemes:", error);
      toast.error("Failed to load schemes");
    }
  };

  const fetchAmcs = async () => {
    try {
      const response = await axios.get(`${base_url}/api/amcs`);
      setAmcs(response.data);
    } catch (error) {
      console.error("Error fetching AMCs:", error);
      toast.error("Failed to load AMCs");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this scheme?")) return;
    try {
      await axios.delete(`${base_url}/api/schemes/${id}`);
      setSchemes((prev) => prev.filter((scheme) => scheme.schemeId !== id));
      toast.success("Scheme deleted successfully");
    } catch (error) {
      console.error("Error deleting scheme:", error);
      toast.error("Failed to delete scheme");
    }
  };

  const openEditModal = (scheme) => {
    setSelectedScheme({ ...scheme,amcId: scheme.amc?.amcId || ""});
    setIsDialogOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setSelectedScheme((prev) => ({ ...prev, [name]: value }));
  };

  const handleAmcChange = (value) => {
    setSelectedScheme((prev) => ({ ...prev, amcId: parseInt(value) }));
  };

  const handleUpdate = async () => {
    try {
      // Create the payload with amcId wrapped in amc object
      const payload = {
        schemeCode: selectedScheme.schemeCode,
        schemeName: selectedScheme.schemeName,
        amc: { amcId: selectedScheme.amcId }, // Send amcId inside the amc object
        isinCode: selectedScheme.isinCode,
        category: selectedScheme.category,
      };

      // Send the PUT request with the payload
      await axios.put(
        `${base_url}/api/schemes/${selectedScheme.schemeId}`,
        payload
      );
      toast.success("Scheme updated successfully");
      fetchSchemes(); // Refresh the list of schemes
      setIsDialogOpen(false); // Close the dialog
    } catch (error) {
      console.error("Error updating scheme:", error);
      toast.error("Failed to update scheme");
    }
  };

  return (
    <>
      <Card className="max-w-6xl mx-auto mt-6">
        <CardHeader>
          <CardTitle className="text-2xl text-black">Scheme List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-black">#</TableHead>
                <TableHead className="text-black">Scheme Code</TableHead>
                <TableHead className="text-black">Scheme Name</TableHead>
                <TableHead className="text-black">AMC Name</TableHead>
                <TableHead className="text-black">AMC Code</TableHead>
                <TableHead className="text-black">ISIN Code</TableHead>
                <TableHead className="text-center text-black">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {schemes.length > 0 ? (
                schemes.map((scheme, index) => (
                  <TableRow key={scheme.schemeId}>
                    <TableCell className="text-black">{index + 1}</TableCell>
                    <TableCell className="text-black">{scheme.schemeCode}</TableCell>
                    <TableCell className="text-black">{scheme.schemeName}</TableCell>
                    <TableCell className="text-black">{scheme.amc.amcName}</TableCell>
                    <TableCell className="text-black">{scheme.amc.amcCode}</TableCell>
                    <TableCell className="text-black">{scheme.isinCode}</TableCell>
                    <TableCell className="text-center space-x-2">
                      <Button
                        variant="secondary"
                        onClick={() => openEditModal(scheme)}
                      >
                        Edit
                      </Button>
                      <Button
                        className="text-red-800"
                        variant="destructive"
                        onClick={() => handleDelete(scheme.schemeId)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan="8"
                    className="text-center text-muted-foreground"
                  >
                    No Schemes found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Scheme Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-white text-black">
          <DialogHeader>
            <DialogTitle>Edit Scheme</DialogTitle>
          </DialogHeader>
          {selectedScheme && (
            <div className="space-y-3 pt-2">
              <Input
                name="schemeCode"
                value={selectedScheme.schemeCode}
                onChange={handleEditChange}
                placeholder="Scheme Code"
                className="text-black"
              />
              <Input
                name="schemeName"
                value={selectedScheme.schemeName}
                onChange={handleEditChange}
                placeholder="Scheme Name"
                className="text-black"
              />
             <Select
  onValueChange={handleAmcChange}
  value={selectedScheme?.amcId ? String(selectedScheme.amcId) : ''} // Ensuring a valid value for empty or undefined amcId
>
  <SelectTrigger className="text-black">
    <SelectValue placeholder="Select AMC" />
  </SelectTrigger>
  <SelectContent className="bg-white text-black">
    {amcs.map((amc) => (
      <SelectItem key={amc.amcId} value={String(amc.amcId)}>
        {amc.amcName}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

              <Input
                name="isinCode"
                value={selectedScheme.isinCode}
                onChange={handleEditChange}
                placeholder="ISIN Code"
                className="text-black"
              />
            </div>
          )}
          <DialogFooter className="pt-4 text-white">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AllSchemeManager;
