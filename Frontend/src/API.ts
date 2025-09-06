// src/services/api.ts

import axios from 'axios';

// API base URL - adjust based on your backend location
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface Patient {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  date_of_birth?: string;
  created_at: string;
}

export interface PatientInput {
  name: string;
  email?: string;
  phone?: string;
  date_of_birth?: string;
}

// API Functions

// Get all patients
export const getPatients = async (): Promise<Patient[]> => {
  try {
    const response = await api.get('/patients');
    return response.data;
  } catch (error) {
    console.error('Error fetching patients:', error);
    throw error;
  }
};

// Get patient by ID
export const getPatientById = async (id: string | number): Promise<Patient> => {
  try {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching patient ${id}:`, error);
    throw error;
  }
};

// Create a new patient
export const createPatient = async (patientData: PatientInput): Promise<Patient> => {
  try {
    const response = await api.post('/patients', patientData);
    return response.data;
  } catch (error) {
    console.error('Error creating patient:', error);
    throw error;
  }
};

// Update a patient
export const updatePatient = async (id: string | number, patientData: PatientInput): Promise<Patient> => {
  try {
    const response = await api.put(`/patients/${id}`, patientData);
    return response.data;
  } catch (error) {
    console.error(`Error updating patient ${id}:`, error);
    throw error;
  }
};

// Delete a patient
export const deletePatient = async (id: string | number): Promise<{ message: string; id: number }> => {
  try {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting patient ${id}:`, error);
    throw error;
  }
};

export default api;
