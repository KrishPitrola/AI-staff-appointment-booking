// src/pages/AppointmentsPage.tsx
import { useHospital } from "@/context/HospitalContext";
import { staticEmergencyAppointments } from "@/context/HospitalContext";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { CalendarDays, PhoneCall, Stethoscope } from "lucide-react";

const AppointmentsPage = () => {
  const { appointments } = useHospital();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Emergency Appointments Section */}
      <Card className="bg-red-50 border-red-200">
        <CardHeader className="bg-red-500 text-white">
          <CardTitle className="flex items-center">
            <Stethoscope className="mr-2 h-5 w-5" />
            Emergency Appointments
          </CardTitle>
          <CardDescription className="text-white/80">
            High-priority emergency cases
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          {staticEmergencyAppointments.length > 0 ? (
            staticEmergencyAppointments.map((appt) => (
              <div
                key={appt.id}
                className="p-4 bg-white rounded-md shadow flex flex-col gap-1 border border-red-100"
              >
                <p className="font-semibold text-red-700">
                  {appt.patientName} - {appt.purpose}
                </p>
                <div className="text-sm text-gray-700 flex gap-2 items-center">
                  <CalendarDays className="h-4 w-4" />
                  {appt.date} at {appt.time}
                </div>
                <div className="text-sm text-gray-700 flex gap-2 items-center">
                  <PhoneCall className="h-4 w-4" />
                  {appt.contact}
                </div>
                <p className="text-sm text-gray-500 italic">
                  {appt.description}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-red-600">
              No emergency cases right now.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Regular Appointments Section */}
      <Card>
        <CardHeader>
          <CardTitle>All Appointments</CardTitle>
          <CardDescription>Regular scheduled appointments</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          {appointments.length > 0 ? (
            appointments.map((appt) => (
              <div
                key={appt.id}
                className="p-4 bg-white rounded-md shadow flex flex-col gap-1 border border-gray-100"
              >
                <p className="font-semibold text-gray-800">
                  {appt.patientName} - {appt.purpose}
                </p>
                <div className="text-sm text-gray-700 flex gap-2 items-center">
                  <CalendarDays className="h-4 w-4" />
                  {appt.date} at {appt.time}
                </div>
                <p className="text-sm text-gray-500 italic">
                  Doctor: {appt.doctor}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No appointments yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AppointmentsPage;
