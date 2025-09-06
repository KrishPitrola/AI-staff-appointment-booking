import { useHospital } from "@/context/HospitalContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Activity,
  Calendar,
  Users,
  UserPlus,
  ArrowRight,
  TrendingUp,
  Bed,
} from "lucide-react";
import { Link } from "react-router-dom";
import { staticEmergencyAppointments } from "@/context/HospitalContext";

const Dashboard = () => {
  const { hospitalData, appointments } = useHospital();
  const todaysAppointments = appointments.filter(
    (app) => app.date === "2023-04-10"
  ).length;

  // Get the current date in a readable format
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const occupancyRate = Math.round(
    (hospitalData.occupiedBeds / hospitalData.totalBeds) * 100
  );

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{hospitalData.name} Dashboard</h1>
        <p className="text-gray-500">{currentDate}</p>
      </div>

      {/* Stats Overview */}
      <div className="mb-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Appointments
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.length}</div>
            <p className="text-xs text-muted-foreground">
              {todaysAppointments} today
            </p>
            <div className="mt-4">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 p-0 text-sm text-primary"
                asChild
              >
                <Link
                  to="/dashboard/appointments"
                  className="flex items-center"
                >
                  <span>View all</span>
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Bed Occupancy</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {hospitalData.occupiedBeds} / {hospitalData.totalBeds}
            </div>
            <div className="mt-2">
              <Progress value={occupancyRate} className="h-2" />
              <p className="mt-1 text-xs text-muted-foreground">
                {occupancyRate}% occupancy rate
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Medical Staff</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {hospitalData.doctors + hospitalData.nurses}
            </div>
            <div className="mt-2 flex items-center space-x-2 text-xs">
              <div>
                <span className="font-medium text-muted-foreground">
                  Doctors:{" "}
                </span>
                <span>{hospitalData.doctors}</span>
              </div>
              <div>
                <span className="font-medium text-muted-foreground">
                  Nurses:{" "}
                </span>
                <span>{hospitalData.nurses}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="stat-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <div
                className={`h-3 w-3 rounded-full ${
                  hospitalData.bedsAvailable ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span className="ml-2 text-lg font-medium">
                {hospitalData.bedsAvailable
                  ? "Beds Available"
                  : "No Beds Available"}
              </span>
            </div>
            <Link to="/dashboard/profile">
              <Button variant="outline" size="sm" className="mt-4">
                Update Status
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.slice(0, 5).map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center">
                    <div className="mr-4 rounded-full bg-primary/10 p-2">
                      <UserPlus className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{appointment.patientName}</p>
                      <p className="text-sm text-gray-500">
                        {appointment.date} • {appointment.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-medium">
                    {appointment.purpose}
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full" asChild>
                <Link to="/dashboard/appointments">View All Appointments</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hospital Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center border-b pb-4">
                <div className="mr-4 w-24 flex-shrink-0 text-sm font-medium">
                  Name:
                </div>
                <div className="flex-1 truncate font-medium">
                  {hospitalData.name}
                </div>
              </div>
              <div className="flex items-center border-b pb-4">
                <div className="mr-4 w-24 flex-shrink-0 text-sm font-medium">
                  Address:
                </div>
                <div className="flex-1 truncate">{hospitalData.address}</div>
              </div>
              <div className="flex items-center border-b pb-4">
                <div className="mr-4 w-24 flex-shrink-0 text-sm font-medium">
                  Phone:
                </div>
                <div className="flex-1 truncate">{hospitalData.phone}</div>
              </div>
              <div className="flex items-center">
                <div className="mr-4 w-24 flex-shrink-0 text-sm font-medium">
                  Email:
                </div>
                <div className="flex-1 truncate">{hospitalData.email}</div>
              </div>

              <Button variant="outline" className="w-full" asChild>
                <Link to="/dashboard/profile">Edit Hospital Profile</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 
      <div className="grid gap-6 md:grid-cols-2">
  {/* Recent Appointments 
  <Card>
    <CardHeader>
      <CardTitle>Recent Appointments</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {appointments.slice(0, 5).map((appointment) => (
          <div
            key={appointment.id}
            className="flex items-center justify-between rounded-lg border p-3"
          >
            <div className="flex items-center">
              <div className="mr-4 rounded-full bg-primary/10 p-2">
                <UserPlus className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{appointment.patientName}</p>
                <p className="text-sm text-gray-500">
                  {appointment.date} • {appointment.time}
                </p>
              </div>
            </div>
            <div className="text-sm font-medium">{appointment.purpose}</div>
          </div>
        ))}
        <Button variant="outline" className="w-full" asChild>
          <Link to="/dashboard/appointments">View All Appointments</Link>
        </Button>
      </div>
    </CardContent>
  </Card>

  {/* Emergency Appointments 
  <Card>
    <CardHeader>
      <CardTitle>Emergency Appointments</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {staticEmergencyAppointments.map((appointment) => (
          <div
            key={appointment.id}
            className="flex items-center justify-between rounded-lg border border-red-500 bg-red-50 p-3"
          >
            <div className="flex items-center">
              <div className="mr-4 rounded-full bg-red-100 p-2">
                <UserPlus className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="font-medium flex items-center gap-2">
                  {appointment.patientName}
                  <span className="text-xs font-semibold text-red-600 border border-red-400 bg-red-100 px-2 py-0.5 rounded">
                    Emergency
                  </span>
                </p>
                <p className="text-sm text-gray-500">
                  {appointment.date} • {appointment.time}
                </p>
              </div>
            </div>
            <div className="text-sm font-medium">{appointment.purpose}</div>
          </div>
        ))}
        <Button variant="destructive" className="w-full" asChild>
          <Link to="/dashboard/appointments">Handle Emergencies</Link>
        </Button>
      </div>
    </CardContent>
  </Card>
</div>   
      */}
    </div>
  );
};

export default Dashboard;
