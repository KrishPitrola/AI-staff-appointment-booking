// Updated EmergencyAppointmentSection.tsx to show static specialist doctor appointments
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useHospital } from "@/context/HospitalContext";
import { CalendarDays, Stethoscope } from "lucide-react";

const SpecialistAppointmentsSection = () => {
  const { appointments } = useHospital();

  const specialistAppointments = appointments.filter((appt) =>
    appt.purpose.toLowerCase().includes("specialist")
  );

  const mockSpecialists = [
    {
      id: "s1",
      doctor: "Dr. Ayesha Khan",
      specialty: "Cardiologist",
      patient: "Darshan Wala",
      date: "2025-04-15",
      time: "09:00 AM",
    },
    {
      id: "s2",
      doctor: "Dr. Rohan Mehta",
      specialty: "Neurologist",
      patient: "Krish Pitrola",
      date: "2025-04-15",
      time: "10:30 AM",
    },
    {
      id: "s3",
      doctor: "Dr. Nisha Iyer",
      specialty: "Dermatologist",
      patient: "Anita Desai",
      date: "2025-04-16",
      time: "02:00 PM",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center">
          <Stethoscope className="mr-2 h-6 w-6 text-blue-600" />
          <CardTitle>Specialist Appointments</CardTitle>
        </div>
        <CardDescription className="text-muted-foreground">
          View upcoming appointments with specialist doctors
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockSpecialists.map((appt) => (
          <div
            key={appt.id}
            className="border rounded-md p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center shadow-sm bg-blue-50"
          >
            <div>
              <p className="font-semibold text-blue-900">
                {appt.patient} with {appt.doctor} ({appt.specialty})
              </p>
              <p className="text-sm text-blue-800">
                Purpose: Specialist Consultation
              </p>
            </div>
            <div className="mt-2 sm:mt-0 flex items-center text-sm text-blue-700">
              <CalendarDays className="mr-1 h-4 w-4" />
              {appt.date} at {appt.time}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default SpecialistAppointmentsSection;
