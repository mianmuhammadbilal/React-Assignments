function Pass({ name = "Unkown", color = "green", marks }) {
  return (
    <div>
      <h1 style={{ color: color }}> Congtraultions! You are Pass!</h1>
      <p>
  <strong>Your Grade Is:</strong>{" "}
  {marks >= 90
    ? "A+"
    : marks >= 80
    ? "A"
    : marks >= 70
    ? "A"
    : marks >= 60
    ? "B"
    : marks >= 50
    ? "F"
    : "F"}
</p>
      <p>
        Mr/Mrs {name} your marks are {marks}{" "}
      </p>
    </div>
  );
}

export default Pass;