import { useState } from "react";
import Input from "../Components/Input";
import Button from "../Components/Button";
import AgeResult from "../Components/AgeResult";
import { validateDate } from "../utils/validators";
import { calculateAge } from "../utils/calculateAge";

export default function AgeCalculator() {
  const [formData, setFormData] = useState({
    day: "",
    month: "",
    year: "",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);

    //  calculating the age :
    const day = Number(formData.day);
    const month = Number(formData.month);
    const year = Number(formData.year);
    const validationError = validateDate(day, month, year);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    const age = calculateAge(day, month, year);

    setResult(age);
  }




  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-extrabold text-center text-purple-600 mb-8">
          Age Calculator
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-3 gap-4"
        >
          <Input
            label="Day"
            type="number"
            name="day"
            value={formData.day}
            onChange={handleChange}
            placeholder="DD"
          />

          <Input
            label="Month"
            type="number"
            name="month"
            value={formData.month}
            onChange={handleChange}
            placeholder="MM"
          />

          <Input
            label="Year"
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="YYYY"
          />

          <div className="col-span-3">
            <Button
              text="Calculate Age"
              type="submit"
            />
          </div>
        </form>
        {error && (
          <p className="text-red-500 text-center mt-4">
            {error}
          </p>
        )}

        <div className="mt-8">
          {result ? (
            <AgeResult
              years={result.years}
              months={result.months}
              days={result.days}
            />
          ) : (
            <p className="text-center text-gray-500">
              Enter your date of birth to calculate your age.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}