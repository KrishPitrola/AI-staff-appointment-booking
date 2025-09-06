// src/pages/EmergencyPage.tsx
import EmergencyAppointmentsSection from "@/components/ui/EmergencyAppointmentsSection";

const EmergencyPage = () => {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Emergency Services</h1>
        <p className="text-gray-500">Request urgent medical attention</p>
      </div>

      <EmergencyAppointmentsSection />
    </div>
  );
};

export default EmergencyPage;
