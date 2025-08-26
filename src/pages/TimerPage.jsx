// import { Link } from "react-router";
import { Container, Button } from "react-bootstrap";
import { useState, useEffect } from "react";
import Header from "../components/Header";

function TimerPage() {
  const [minutes, setMinutes] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const storedMinutes = localStorage.getItem("timer_minutes");
    if (storedMinutes) {
      setMinutes(parseInt(storedMinutes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("timer_minutes", minutes);
  }, [minutes]);

  useEffect(() => {
    let timer;
    if (isRunning && secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, secondsLeft]);

  const startTimer = () => {
    if (minutes > 0) {
      setSecondsLeft(minutes * 60);
      setIsRunning(true);
    }
  };

  const stopTimer = () => {
    setIsRunning(false);
    setSecondsLeft(0);
  };

  const incrementMinutes = () => setMinutes((prev) => prev + 1);
  const decrementMinutes = () => setMinutes((prev) => Math.max(0, prev - 1));

  const timerStyle = {
    width: "360px",
    height: "360px",
    borderRadius: "50%",
    backgroundColor: "#0A5C4B",
    color: "white",
    fontSize: "72px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 0 40px rgba(10, 92, 75, 0.6)",
    flexDirection: "column",
    marginBottom: "40px",
  };

  const controlButtonStyle = {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    fontSize: "24px",
    border: "none",
    color: "white",
    cursor: "pointer",
  };

  const formatTime = () => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <>
      <Header />
      <Container
        fluid
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div style={timerStyle}>
          {isRunning ? formatTime() : `${minutes}m`}
        </div>

        {!isRunning && (
          <div className="d-flex justify-content-center gap-4 mb-4">
            <button
              style={{ ...controlButtonStyle, backgroundColor: "#dc3545" }}
              onClick={decrementMinutes}
              disabled={minutes === 0}
            >
              −
            </button>
            <button
              style={{ ...controlButtonStyle, backgroundColor: "#28a745" }}
              onClick={incrementMinutes}
            >
              +
            </button>
          </div>
        )}

        {!isRunning ? (
          <Button variant="success" onClick={startTimer} disabled={minutes === 0}>
            Start Timer
          </Button>
        ) : (
          <Button variant="danger" onClick={stopTimer}>
            Stop Timer
          </Button>
        )}
      </Container>
    </>
  );
}

export default TimerPage;
