export function calculateAge(day, month, year) {
  const today = new Date();

  let currentDay = today.getDate();
  let currentMonth = today.getMonth() + 1;
  let currentYear = today.getFullYear();

  let years = currentYear - year;
  let months = currentMonth - month;
  let days = currentDay - day;

  // Borrow days if needed
  if (days < 0) {
    months--;

    const previousMonthDays = new Date(
      currentYear,
      currentMonth - 1,
      0
    ).getDate();

    days += previousMonthDays;
  }

  // Borrow months if needed
  if (months < 0) {
    years--;
    months += 12;
  }

  return {
    years,
    months,
    days,
  };
}