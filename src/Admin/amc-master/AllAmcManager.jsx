import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { toast } from "sonner";

function AllAmcManager() {
  const [amcs, setAmcs] = useState([]);
  const [selectedAmc, setSelectedAmc] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const base_url = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetchAmcs();
  }, []);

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
    if (!window.confirm("Are you sure you want to delete this AMC?")) return;
    try {
      await axios.delete(`${base_url}/api/amcs/${id}`);
      setAmcs((prev) => prev.filter((amc) => amc.amcId !== id));
      toast.success("AMC deleted successfully");
    } catch (error) {
      console.error("Error deleting AMC:", error);
      toast.error("Failed to delete AMC");
    }
  };

  const openEditModal = (amc) => {
    setSelectedAmc({ ...amc }); // Create a copy
    setIsDialogOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setSelectedAmc((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`${base_url}/api/amcs/${selectedAmc.amcId}`, selectedAmc);
      toast.success("AMC updated successfully");
      setAmcs((prev) =>
        prev.map((amc) => (amc.amcId === selectedAmc.amcId ? selectedAmc : amc))
      );
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error updating AMC:", error);
      toast.error("Failed to update AMC");
    }
  };

  return (
    <>
      <Card className="max-w-5xl mx-auto mt-6">
        <CardHeader>
          <CardTitle className="text-2xl text-black">AMC List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-black">#</TableHead>
                <TableHead className="text-black">AMC Code</TableHead>
                <TableHead className="text-black">AMC Name</TableHead>
                <TableHead className="text-center text-black">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {amcs.length > 0 ? (
                amcs.map((amc, index) => (
                  <TableRow key={amc.amcId}>
                    <TableCell className="text-black">{index + 1}</TableCell>
                    <TableCell className="text-black">{amc.amcCode}</TableCell>
                    <TableCell className="text-black">{amc.amcName}</TableCell>
                    <TableCell className="text-center space-x-2">
                      <Button variant="secondary" onClick={() => openEditModal(amc)}>
                        Edit
                      </Button>
                      <Button className="text-red-800" variant="destructive" onClick={() => handleDelete(amc.amcId)}>
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan="4" className="text-center text-muted-foreground">
                    No AMCs found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit AMC Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen} className="bg-white">
        <DialogContent className="bg-white text-black">
          <DialogHeader>
            <DialogTitle>Edit AMC</DialogTitle>
          </DialogHeader>
          {selectedAmc && (
            <div className="space-y-4">
              <Input
                name="amcCode"
                value={selectedAmc.amcCode}
                onChange={handleEditChange}
                placeholder="AMC Code"
              />
              <Input
                name="amcName"
                value={selectedAmc.amcName}
                onChange={handleEditChange}
                placeholder="AMC Name"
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

export default AllAmcManager;
