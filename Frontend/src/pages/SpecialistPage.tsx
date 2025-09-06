// src/pages/EmergencyPage.tsx
import SpecialistAppointmentsSection from "@/components/ui/specialist";

const SpecialistPage = () => {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Specialist Doctors</h1>
        <p className="text-gray-500">Service in special healthcare</p>
      </div>

      <SpecialistAppointmentsSection />
    </div>
  );
};

export default SpecialistPage;
