import React, { useState } from "react";
import { predictInsurance } from "@/services/api";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import ResultCard from "./ResultCard";

function PredictionForm() {
  // State for form inputs
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    income_lpa: "",
    smoker: false,
    city: "",
    occupation: "student",
  });

  // State for loading and error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Handle text/number input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle field blur for validation
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate field
    const error = validateField(name, value);
    if (error) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  // Field validation
  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "age": {
        if (!value) return "Age is required";
        const age = parseInt(value);
        if (age < 1 || age > 119) return "Age must be between 1-119";
        return "";
      }
      case "weight": {
        if (!value) return "Weight is required";
        const weight = parseFloat(value);
        if (weight <= 0) return "Weight must be greater than 0";
        return "";
      }
      case "height": {
        if (!value) return "Height is required";
        const height = parseFloat(value);
        if (height <= 0 || height > 2.5)
          return "Height must be between 0.1-2.5m";
        return "";
      }
      case "income_lpa": {
        if (!value) return "Income is required";
        parseFloat(value);

        return "";
      }
      case "city": {
        if (!value) return "City is required";
        return "";
      }
      default:
        return "";
    }
  };

  // Handle switch toggle for smoker
  const handleSmokerChange = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      smoker: checked,
    }));
  };

  // Check if form is valid
  const isFormValid = (): boolean => {
    const requiredFields = ["age", "weight", "height", "income_lpa", "city"];
    for (const field of requiredFields) {
      const value = formData[field as keyof typeof formData].toString();
      if (!value || validateField(field, value)) {
        return false;
      }
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate all fields
    const errors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      if (key !== "smoker" && key !== "occupation") {
        const value = formData[key as keyof typeof formData].toString();
        const fieldError = validateField(key, value);
        if (fieldError) {
          errors[key] = fieldError;
        }
      }
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);

    try {
      // Convert strings to numbers
      const payload = {
        age: parseInt(formData.age),
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        income_lpa: parseFloat(formData.income_lpa),
        smoker: formData.smoker,
        city: formData.city,
        occupation: formData.occupation,
      };

      const response = await predictInsurance(payload);
      console.log("Prediction result:", response);

      setResult(response);
    } catch (err) {
      // Properly type error
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-6 sm:py-8"
      style={{ backgroundColor: "#F7F9FC" }}
    >
      <div className="w-full max-w-[480px]">
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Get Your Health Insurance Quote
          </h1>
          <p className="mt-2 sm:mt-3 text-sm text-gray-600 font-normal leading-relaxed">
            Complete the details below to see your premium category.
          </p>
        </div>

        <Card className="border-0 rounded-[14px] shadow-lg shadow-gray-200/40 bg-white">
          <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-4 sm:px-6 py-4 sm:py-5">
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 tracking-tight">
              Personal Details
            </CardTitle>
          </CardHeader>

          <CardContent className="bg-white px-4 sm:px-6 py-4 sm:py-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 sm:space-y-6"
              aria-label="Health Insurance Quote Form"
            >
              {/* Personal Details Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3 sm:mb-4">
                  Personal Details
                </h3>
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  {/* Age Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="age"
                      className="text-sm font-medium text-gray-900 block"
                    >
                      Age
                    </Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      value={formData.age}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      min="1"
                      max="119"
                      error={touched.age ? fieldErrors.age : undefined}
                      isValid={
                        !!(touched.age && formData.age && !fieldErrors.age)
                      }
                    />
                    {!fieldErrors.age && (
                      <p className="text-xs text-gray-600 font-normal">
                        Years (1–119)
                      </p>
                    )}
                  </div>

                  {/* Occupation Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="occupation"
                      className="text-sm font-medium text-gray-900 block"
                    >
                      Occupation
                    </Label>
                    <select
                      id="occupation"
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-label="Select your occupation"
                      aria-required="true"
                      className="flex h-11 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:border-blue-400 focus-visible:shadow-lg focus-visible:shadow-blue-100 transition-all duration-200"
                      required
                    >
                      <option className="text-gray-800" value="student">
                        Student
                      </option>
                      <option className="text-gray-800" value="private_job">
                        Private Job
                      </option>
                      <option className="text-gray-800" value="government_job">
                        Government Job
                      </option>
                      <option className="text-gray-800" value="business_owner">
                        Business Owner
                      </option>
                      <option className="text-gray-800" value="freelancer">
                        Freelancer
                      </option>
                      <option className="text-gray-800" value="retired">
                        Retired
                      </option>
                      <option className="text-gray-800" value="unemployed">
                        Unemployed
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Body Metrics Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3 sm:mb-4">
                  Body Metrics
                </h3>
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  {/* Weight Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="weight"
                      className="text-sm font-medium text-gray-900 block"
                    >
                      Weight
                    </Label>
                    <Input
                      id="weight"
                      name="weight"
                      type="number"
                      step="0.1"
                      value={formData.weight}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      min="0.1"
                      error={touched.weight ? fieldErrors.weight : undefined}
                      isValid={
                        !!(
                          touched.weight &&
                          formData.weight &&
                          !fieldErrors.weight
                        )
                      }
                    />
                    {!fieldErrors.weight && (
                      <p className="text-xs text-gray-600 font-normal">
                        In kilograms
                      </p>
                    )}
                  </div>

                  {/* Height Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="height"
                      className="text-sm font-medium text-gray-900 block"
                    >
                      Height
                    </Label>
                    <Input
                      id="height"
                      name="height"
                      type="number"
                      step="0.01"
                      value={formData.height}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      min="0.1"
                      max="2.5"
                      error={touched.height ? fieldErrors.height : undefined}
                      isValid={
                        !!(
                          touched.height &&
                          formData.height &&
                          !fieldErrors.height
                        )
                      }
                    />
                    {!fieldErrors.height && (
                      <p className="text-xs text-gray-600 font-normal">
                        In meters
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Income & Location Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3 sm:mb-4">
                  Income & Location
                </h3>
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                  {/* Income Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="income_lpa"
                      className="text-sm font-medium text-gray-900 block"
                    >
                      Annual Income
                    </Label>
                    <Input
                      id="income_lpa"
                      name="income_lpa"
                      type="number"
                      step="0.1"
                      value={formData.income_lpa}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      error={
                        touched.income_lpa ? fieldErrors.income_lpa : undefined
                      }
                      isValid={
                        !!(
                          touched.income_lpa &&
                          formData.income_lpa &&
                          !fieldErrors.income_lpa
                        )
                      }
                    />
                    {!fieldErrors.income_lpa && (
                      <p className="text-xs text-gray-600 font-normal">
                        Lakhs per annum
                      </p>
                    )}
                  </div>

                  {/* City Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="city"
                      className="text-sm font-medium text-gray-900 block"
                    >
                      City
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      error={touched.city ? fieldErrors.city : undefined}
                      isValid={
                        !!(touched.city && formData.city && !fieldErrors.city)
                      }
                    />
                    {!fieldErrors.city && (
                      <p className="text-xs text-gray-600 font-normal">
                        Your city of residence
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Lifestyle Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3 sm:mb-4">
                  Lifestyle
                </h3>

                {/* Smoker Switch */}
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2 sm:mb-3">
                    Do you smoke?
                  </p>
                  <div className="flex gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => handleSmokerChange(false)}
                      aria-label="No, I do not smoke"
                      aria-pressed={!formData.smoker}
                      className={`toggle-button flex-1 h-11 rounded-lg font-medium transition-all duration-200 border-2 ${
                        !formData.smoker
                          ? "toggle-button--active shadow-lg shadow-blue-200"
                          : "toggle-button--inactive hover:border-gray-300"
                      }`}
                    >
                      No
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSmokerChange(true)}
                      aria-label="Yes, I smoke"
                      aria-pressed={formData.smoker}
                      className={`toggle-button flex-1 h-11 rounded-lg font-medium transition-all duration-200 border-2 ${
                        formData.smoker
                          ? "toggle-button--active shadow-lg shadow-blue-200"
                          : "toggle-button--inactive hover:border-gray-300"
                      }`}
                    >
                      Yes
                    </button>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800">
                  <p className="font-semibold">Error: {error}</p>
                </div>
              )}

              {/* Submit Button - INSIDE FORM */}
              <div className="pt-6 sm:pt-6">
                <Button
                  type="submit"
                  disabled={loading || !isFormValid()}
                  className="quote-button w-full h-11 sm:h-12 font-semibold rounded-lg text-sm sm:text-base"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Predicting...
                    </>
                  ) : (
                    "Display Quote"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {result && <ResultCard result={result} />}
      </div>
    </div>
  );
}

export default PredictionForm;
