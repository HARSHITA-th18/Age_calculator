export function validateDate(day, month, year) {
  // Empty fields
  if (!day || !month || !year) {
    return "All fields are required.";
  }

  // Month validation
  if (month < 1 || month > 12) {
    return "Month must be between 1 and 12.";
  }

  // Day validation
  if (day < 1 || day > 31) {
    return "Day must be between 1 and 31.";
  }

  const dob = new Date(year, month - 1, day);

  // Invalid calendar date
  if (
    dob.getFullYear() !== year ||
    dob.getMonth() !== month - 1 ||
    dob.getDate() !== day
  ) {
    return "Please enter a valid date.";
  }

  // Future date
  if (dob > new Date()) {
    return "Date cannot be in the future.";
  }

  return "";
}