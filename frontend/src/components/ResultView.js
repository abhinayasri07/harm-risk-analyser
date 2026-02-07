export default function ResultView({ result }) {
  if (!result) return null;

  let color = "green";
  let level = "Low Risk";

  if (result.harmIndex >= 7) {
    color = "red";
    level = "High Risk";
  } else if (result.harmIndex >= 4) {
    color = "orange";
    level = "Medium Risk";
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h3 style={{ color }}>
        Harm Index: {result.harmIndex} ({level})
      </h3>

      <ul>
        {result.explanation.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
    </div>
  );
}
