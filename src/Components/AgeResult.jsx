// export default function AgeResult({
//   years,
//   months,
//   days,
// }) {
//   return (
//     <div>
//       <h1>{years} Years</h1>
//       <h1>{months} Months</h1>
//       <h1>{days} Days</h1>
//     </div>
//   );
// }

// export default function AgeResult({
//   years,
//   months,
//   days,
// }) {
//   return (
//     <div className="text-center text-2xl font-semibold space-y-2">
//       <p>{years} Years</p>
//       <p>{months} Months</p>
//       <p>{days} Days</p>
//     </div>
//   );
// }

export default function AgeResult({
  years,
  months,
  days,
}) {
  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-5xl font-extrabold italic">
        <span className="text-purple-600">{years}</span>{" "}
        <span className="text-gray-900">Years</span>
      </h2>

      <h2 className="text-5xl font-extrabold italic">
        <span className="text-purple-600">{months}</span>{" "}
        <span className="text-gray-900">Months</span>
      </h2>

      <h2 className="text-5xl font-extrabold italic">
        <span className="text-purple-600">{days}</span>{" "}
        <span className="text-gray-900">Days</span>
      </h2>
    </div>
  );
}