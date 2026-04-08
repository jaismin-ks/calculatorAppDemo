import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");

  const handleClick = (value) => {
    setDisplay((prev) => (prev === "0" ? value : prev + value));
  };

  const handleClear = () => setDisplay("0");

  const handleEquals = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.calculatorCard}>
        {/* Display */}
        <div style={styles.display} data-cy="display">
          {display}
        </div>

        {/* Buttons Grid */}
        <div style={styles.grid}>
          <button
            data-cy="btn-clear"
            style={{ ...styles.button, ...styles.clearBtn }}
            onClick={handleClear}
          >
            C
          </button>

          {/* Operators */}
          <button
            data-cy="btn-div"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("/")}
          >
            ÷
          </button>
          <button
            data-cy="btn-mul"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("*")}
          >
            ×
          </button>
          <button
            data-cy="btn-sub"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("-")}
          >
            -
          </button>

          {/* Numbers */}
          {[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map((num) => (
            <button
              key={num}
              data-cy={`btn-${num}`}
              style={styles.button}
              onClick={() => handleClick(num.toString())}
            >
              {num}
            </button>
          ))}

          {/* Add */}
          <button
            data-cy="btn-add"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("+")}
          >
            +
          </button>

          {/* Equals */}
          <button
            data-cy="btn-equals"
            style={{ ...styles.button, ...styles.equalsBtn }}
            onClick={handleEquals}
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f4f7f6",
    fontFamily: "sans-serif",
  },
  calculatorCard: {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    width: "300px",
  },
  display: {
    backgroundColor: "#222",
    color: "#4ade80",
    fontSize: "2rem",
    padding: "15px",
    textAlign: "right",
    borderRadius: "8px",
    marginBottom: "20px",
    minHeight: "40px",
    wordWrap: "break-word",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
  },
  button: {
    padding: "15px",
    fontSize: "1.1rem",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#f0f0f0",
    color: "#333",
    cursor: "pointer",
    fontWeight: "600",
  },
  operatorBtn: {
    backgroundColor: "#ff9f0a",
    color: "white",
  },
  clearBtn: {
    backgroundColor: "#ff3b30",
    color: "white",
  },
  equalsBtn: {
    gridColumn: "span 2",
    backgroundColor: "#007aff",
    color: "white",
  },
};