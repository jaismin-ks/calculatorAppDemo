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
        <div style={styles.display} data-cy="display">
          {display}
        </div>

        <div style={styles.grid}>
          <button
            data-cy="btn-clear"
            style={{ ...styles.button, ...styles.clearBtn }}
            onClick={handleClear}
          >
            C
          </button>
          <button
            data-cy="btn-e"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("E")}
          >
            E
          </button>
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

          <button data-cy="btn-7" style={styles.button} onClick={() => handleClick("7")}>7</button>
          <button data-cy="btn-8" style={styles.button} onClick={() => handleClick("8")}>8</button>
          <button data-cy="btn-9" style={styles.button} onClick={() => handleClick("9")}>9</button>
          <button
            data-cy="btn-sub"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("-")}
          >
            -
          </button>

          <button data-cy="btn-4" style={styles.button} onClick={() => handleClick("4")}>4</button>
          <button data-cy="btn-5" style={styles.button} onClick={() => handleClick("5")}>5</button>
          <button data-cy="btn-6" style={styles.button} onClick={() => handleClick("6")}>6</button>
          <button
            data-cy="btn-add"
            style={{ ...styles.button, ...styles.operatorBtn }}
            onClick={() => handleClick("+")}
          >
            +
          </button>

          <button data-cy="btn-1" style={styles.button} onClick={() => handleClick("1")}>1</button>
          <button data-cy="btn-2" style={styles.button} onClick={() => handleClick("2")}>2</button>
          <button data-cy="btn-3" style={styles.button} onClick={() => handleClick("3")}>3</button>
          <button
            data-cy="btn-equals"
            style={{ ...styles.button, ...styles.equalsBtn, gridRow: "span 2" }}
            onClick={handleEquals}
          >
            =
          </button>

          <button
            data-cy="btn-0"
            style={{ ...styles.button, gridColumn: "span 3" }}
            onClick={() => handleClick("0")}
          >
            0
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
    backgroundColor: "#007aff",
    color: "white",
  },
};