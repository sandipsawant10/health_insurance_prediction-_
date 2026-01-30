import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface PredictionPayload {
  age: number;
  weight: number;
  height: number;
  income_lpa: number;
  smoker: boolean;
  city: string;
  occupation: string;
}

export const predictInsurance = async (formData: PredictionPayload) => {
  try {
    const response = await axios.post(`${API_URL}/predict`, formData);
    return response.data;
  } catch (error) {
    console.log("API Error:", error);
    throw error;
  }
};
