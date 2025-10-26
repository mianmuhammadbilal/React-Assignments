function Fail({ name = "Unkown", color = "red", marks }) {
  return (
    <div>
      {marks === undefined ? (
        <h1>Marks are not uploaded yet!</h1>
      ) : (
        <div>
          <h1 style={{ color: color }}>Fail!</h1>
          <p>
            Mr/Mrs {name} your marks are {marks}{" "}
          </p>
          <strong><p>Your Grade is: F</p></strong>
        </div>
      )}
    </div>
  );
}

export default Fail;