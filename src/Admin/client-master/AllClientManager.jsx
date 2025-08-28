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

function AllClientManager() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const base_url = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await axios.get(`${base_url}/api/clients`);
      setClients(response.data);
    } catch (error) {
      console.error("Error fetching clients:", error);
      toast.error("Failed to load clients");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    try {
      await axios.delete(`${base_url}/api/clients/${id}`);
      setClients((prev) =>
        prev.map((client) =>
          client.clientId === id ? { ...client, isActive: false } : client
        )
      );
      toast.success("Client marked as inactive");
    } catch (error) {
      console.error("Error deleting client:", error);
      toast.error("Failed to delete client");
    }
  };

  const handleReactivate = async (id) => {
    try {
      const updatedClient = clients.find((c) => c.clientId === id);
      const response = await axios.put(`${base_url}/api/clients/${id}`, {
        ...updatedClient,
        isActive: true,
      });
      setClients((prev) =>
        prev.map((client) =>
          client.clientId === id ? { ...client, isActive: true } : client
        )
      );
      toast.success("Client reactivated successfully");
    } catch (error) {
      console.error("Error reactivating client:", error);
      toast.error("Failed to reactivate client");
    }
  };

  const openEditModal = (client) => {
    setSelectedClient({ ...client });
    setIsDialogOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setSelectedClient((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `${base_url}/api/clients/${selectedClient.clientId}`,
        selectedClient
      );
      toast.success("Client updated successfully");
      setClients((prev) =>
        prev.map((c) =>
          c.clientId === selectedClient.clientId ? selectedClient : c
        )
      );
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error updating client:", error);
      toast.error("Failed to update client");
    }
  };

  return (
    <>
      <Card className="max-w-6xl mx-auto mt-6">
        <CardHeader>
          <CardTitle className="text-2xl text-black">Client List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-black">#</TableHead>
                <TableHead className="text-black">PAN</TableHead>
                <TableHead className="text-black">Name</TableHead>
                <TableHead className="text-black">Mobile</TableHead>
                <TableHead className="text-black">Status</TableHead>
                <TableHead className="text-center text-black">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.length > 0 ? (
                clients.map((client, index) => (
                  <TableRow key={client.clientId}>
                    <TableCell className="text-black">{index + 1}</TableCell>
                    <TableCell className="text-black">{client.pan}</TableCell>
                    <TableCell className="text-black">{client.name}</TableCell>
                    <TableCell className="text-black">{client.mobile}</TableCell>
                    <TableCell className="text-black">
                      <span
                        className={`font-medium ${
                          client.isActive ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {client.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell className="text-black text-center space-x-2">
                      {client.isActive ? (
                        <>
                          <Button
                            variant="secondary"
                            className="text-white"
                            onClick={() => openEditModal(client)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            className="text-red-800"
                            onClick={() => handleDelete(client.clientId)}
                          >
                            Delete
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="outline"
                          className="text-green-700 border-green-700 hover:bg-green-50"
                          onClick={() => handleReactivate(client.clientId)}
                        >
                          Reactivate
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan="6" className="text-center text-muted-foreground">
                    No Clients found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Client Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-white text-black">
          <DialogHeader>
            <DialogTitle>Edit Client</DialogTitle>
          </DialogHeader>
          {selectedClient && (
            <div className="space-y-3 pt-2">
              <Input
                name="name"
                value={selectedClient.name}
                onChange={handleEditChange}
                placeholder="Name"
                className="text-black"
              />
              <Input
                name="dob"
                value={selectedClient.dob}
                onChange={handleEditChange}
                placeholder="DOB (YYYY-MM-DD)"
                className="text-black"
              />
              <Input
                name="pan"
                value={selectedClient.pan}
                onChange={handleEditChange}
                placeholder="PAN"
                className="text-black"
              />
              <Input
                name="taxStatus"
                value={selectedClient.taxStatus}
                onChange={handleEditChange}
                placeholder="Tax Status"
                className="text-black"
              />
              <Input
                name="mobile"
                value={selectedClient.mobile}
                onChange={handleEditChange}
                placeholder="Mobile"
                className="text-black"
              />
              <Input
                name="email"
                value={selectedClient.email}
                onChange={handleEditChange}
                placeholder="Email"
                className="text-black"
              />
              <Input
                name="address"
                value={selectedClient.address}
                onChange={handleEditChange}
                placeholder="Address"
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

export default AllClientManager;
