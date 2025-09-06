
import { useState } from "react";
import { useHospital } from "@/context/HospitalContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";

const ProfilePage = () => {
  const { hospitalData, updateHospitalData } = useHospital();
  const { toast } = useToast();

  // State for form fields
  const [formData, setFormData] = useState({
    name: hospitalData.name,
    regNumber: hospitalData.regNumber || "",
    address: hospitalData.address,
    phone: hospitalData.phone,
    email: hospitalData.email,
    city: hospitalData.city || "",
    state: hospitalData.state || "",
    zipCode: hospitalData.zipCode || "",
    bedsAvailable: hospitalData.bedsAvailable,
    totalBeds: hospitalData.totalBeds,
    occupiedBeds: hospitalData.occupiedBeds,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'number' ? Number(value) : value;
    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSwitchChange = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      bedsAvailable: checked,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateHospitalData(formData);
    toast({
      title: "Profile Updated",
      description: "Your hospital profile has been updated successfully.",
    });
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Hospital Profile</h1>
        <p className="text-gray-500">Manage your hospital information and settings</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="general">General Information</TabsTrigger>
          <TabsTrigger value="contact">Contact & Location</TabsTrigger>
          <TabsTrigger value="capacity">Capacity & Resources</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>Hospital Details</CardTitle>
                <CardDescription>
                  Update your hospital's basic information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Hospital Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="regNumber">Registration Number</Label>
                  <Input
                    id="regNumber"
                    name="regNumber"
                    value={formData.regNumber}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="bedsAvailable" className="text-base">
                      {formData.bedsAvailable ? "Beds Available" : "No Beds Available"}
                    </Label>
                    <p className="text-sm text-gray-500">
                      Toggle this when your hospital has no available beds
                    </p>
                  </div>
                  <Switch
                    id="bedsAvailable"
                    checked={formData.bedsAvailable}
                    onCheckedChange={handleSwitchChange}
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button type="submit">Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </TabsContent>
        
        <TabsContent value="contact">
          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>Contact & Location</CardTitle>
                <CardDescription>
                  Update your hospital's address and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">Zip Code</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button type="submit">Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </TabsContent>
        
        <TabsContent value="capacity">
          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>Hospital Capacity</CardTitle>
                <CardDescription>
                  Update your hospital's bed capacity and occupancy
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="totalBeds">Total Beds</Label>
                    <Input
                      id="totalBeds"
                      name="totalBeds"
                      type="number"
                      value={formData.totalBeds}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="occupiedBeds">Occupied Beds</Label>
                    <Input
                      id="occupiedBeds"
                      name="occupiedBeds"
                      type="number"
                      value={formData.occupiedBeds}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                
                {formData.occupiedBeds > formData.totalBeds && (
                  <div className="rounded-md bg-red-50 p-4 text-sm text-red-800">
                    Warning: Occupied beds cannot exceed total beds
                  </div>
                )}
                
                <div className="flex justify-end">
                  <Button 
                    type="submit"
                    disabled={formData.occupiedBeds > formData.totalBeds}
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfilePage;
