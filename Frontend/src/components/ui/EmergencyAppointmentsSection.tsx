import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { CalendarDays, PhoneCall, Stethoscope } from "lucide-react";
import { staticEmergencyAppointments } from "@/context/HospitalContext";

const EmergencyAppointmentsSection = () => {
  return (
    <Card className="bg-red-50 border-red-200">
      <CardHeader className="bg-red-500 text-white">
        <CardTitle className="flex items-center">
          <Stethoscope className="mr-2 h-5 w-5" />
          Emergency Appointments
        </CardTitle>
        <CardDescription className="text-white/80">
          These are high-priority patient requests for immediate care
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
              <p className="text-sm text-gray-500 italic">{appt.description}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-red-600">No emergency cases right now.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default EmergencyAppointmentsSection;
