// Updated HospitalContext.tsx with static emergency appointment entries on top
import React, { createContext, useState, useContext, useEffect } from "react";

// Emergency appointments displayed separately
export const staticEmergencyAppointments = [
  {
    id: "e1",
    patientName: "Darshan Wala",
    date: "2025-04-15",
    time: "08:00 AM",
    purpose: "EMERGENCY: Severe Chest Pain",
    doctor: "Dr. Mehra",
    status: "Pending",
    contact: "9876543210",
    description:
      "Patient experiencing intense chest pain and shortness of breath.",
    isEmergency: true,
  },
  {
    id: "e2",
    patientName: "Meera Das",
    date: "2025-04-14",
    time: "09:30 AM",
    purpose: "EMERGENCY: Trauma from Road Accident",
    doctor: "Dr. Iqbal",
    status: "In Progress",
    contact: "8888888888",
    description: "Head injury and broken arm after bike accident.",
    isEmergency: true,
  },
  {
    id: "e3",
    patientName: "Veenet",
    date: "2025-04-14",
    time: "09:30 AM",
    purpose: "EMERGENCY: Trauma from Road Accident",
    doctor: "Dr. Iqbal",
    status: "In Progress",
    contact: "8888888888",
    description: "Head injury and broken arm after bike accident.",
    isEmergency: true,
  },
];

// Define the shape of the hospital data
type HospitalData = {
  name: string;
  address: string;
  phone: string;
  email: string;
  bedsAvailable: boolean;
  totalBeds: number;
  occupiedBeds: number;
  doctors: number;
  nurses: number;
  staff: number;
  regNumber: string;
  city: string;
  state: string;
  zipCode: string;
};

// Define the shape of the appointment data
type Appointment = {
  id: string;
  patientName: string;
  date: string;
  time: string;
  purpose: string;
  doctor: string;
  status?: string;
  contact?: string;
  description?: string;
  isEmergency?: boolean;
};

// Define the shape of the context
type HospitalContextType = {
  user: { name: string; email: string } | null;
  isAuthenticated: boolean;
  hospitalData: HospitalData;
  appointments: Appointment[];
  addAppointment: (appointment: Appointment) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateHospitalData: (data: Partial<HospitalData>) => void;
  deleteAppointment: (id: string) => void;
};

const HospitalContext = createContext<HospitalContextType | undefined>(
  undefined
);

const mockHospitalData: HospitalData = {
  name: "Saraswati Hospital",
  address: "Charkop, Kandivali (W)",
  phone: "(123)456-7890",
  email: "info@saraswatihospital.com",
  bedsAvailable: true,
  totalBeds: 10,
  occupiedBeds: 3,
  doctors: 45,
  nurses: 120,
  staff: 75,
  regNumber: "GH-12345",
  city: "Medical City",
  state: "Healthcare State",
  zipCode: "400 067",
};

const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "Darshan Wala",
    date: "2023-04-11",
    time: "11:00 AM",
    purpose: "Annual Checkup",
    doctor: "Dr. Johnson",
  },
  {
    id: "2",
    patientName: "Krish Pitrola",
    date: "2023-04-10",
    time: "10:15 AM",
    purpose: "Lab Results Review",
    doctor: "Dr. Martinez",
  },
  {
    id: "3",
    patientName: "Robert Smith",
    date: "2023-04-10",
    time: "11:00 AM",
    purpose: "Vaccination",
    doctor: "Dr. Patel",
  },
  {
    id: "4",
    patientName: "Sarah Wilson",
    date: "2023-04-11",
    time: "09:00 AM",
    purpose: "Cardiology Follow-up",
    doctor: "Dr. Lee",
  },
  {
    id: "5",
    patientName: "Michael Johnson",
    date: "2023-04-11",
    time: "14:30 PM",
    purpose: "Physical Therapy",
    doctor: "Dr. Thompson",
  },
];

export const HospitalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );
  const [hospitalData, setHospitalData] =
    useState<HospitalData>(mockHospitalData);
  const [appointments, setAppointments] =
    useState<Appointment[]>(mockAppointments);

  useEffect(() => {
    const storedUser = localStorage.getItem("hospitalUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    if (email && password.length >= 6) {
      const mockUser = { name: email.split("@")[0], email };
      setUser(mockUser);
      localStorage.setItem("hospitalUser", JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const signup = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    if (name && email && password.length >= 6) {
      const newUser = { name, email };
      setUser(newUser);
      localStorage.setItem("hospitalUser", JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("hospitalUser");
  };

  const updateHospitalData = (data: Partial<HospitalData>) => {
    setHospitalData((prev) => ({ ...prev, ...data }));
  };

  const deleteAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.filter((appointment) => appointment.id !== id)
    );
  };

  const addAppointment = (appointment: Appointment) => {
    setAppointments((prev) => [...prev, appointment]);
  };

  return (
    <HospitalContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        hospitalData,
        appointments,
        login,
        signup,
        logout,
        updateHospitalData,
        deleteAppointment,
        addAppointment,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (context === undefined) {
    throw new Error("useHospital must be used within a HospitalProvider");
  }
  return context;
};
