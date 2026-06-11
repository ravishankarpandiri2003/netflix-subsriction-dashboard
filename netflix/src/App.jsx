import { useState } from "react";
import "./App.css";

function App() {
  const [plan, setPlan] = useState("Basic");
  const [price, setPrice] = useState(199);
  const [status, setStatus] = useState("Active");

  const upgradePlan = () => {
    if (plan === "Basic") {
      setPlan("Standard");
      setPrice(499);
    } else if (plan === "Standard") {
      setPlan("Premium");
      setPrice(649);
    }
  };

  const pauseSubscription = () => {
    setStatus("Paused");
  };

  const resumeSubscription = () => {
    setStatus("Active");
  };

  return (
    <div className="container">
      <div className="dashboard">
        <h1 className="logo">NETFLIX</h1>
        <h2>Subscription Dashboard</h2>

        <div className="details">
          <h3>📦 Plan: {plan}</h3>
          <h3>💰 Price: ₹{price}/month</h3>
          <h3>
            📡 Status:
            <span
              className={
                status === "Active"
                  ? "status-active"
                  : "status-paused"
              }
            >
              {" "}
              {status}
            </span>
          </h3>
        </div>

        {status === "Active" ? (
          <p className="message success">
            ✅ Enjoy your shows!
          </p>
        ) : (
          <p className="message error">
            ❌ Subscription Paused
          </p>
        )}

        {plan === "Basic" && (
          <div className="features">
            <h4>Basic Features</h4>
            <ul>
              <li>HD Streaming</li>
              <li>1 Device Access</li>
            </ul>
          </div>
        )}

        {plan === "Standard" && (
          <div className="features">
            <h4>Standard Features</h4>
            <ul>
              <li>Full HD Streaming</li>
              <li>2 Device Access</li>
              <li>Offline Downloads</li>
            </ul>
          </div>
        )}

        {plan === "Premium" && (
          <div className="features premium">
            <h4>⭐ Ultra HD Enabled</h4>
            <ul>
              <li>4K Ultra HD Streaming</li>
              <li>4 Device Access</li>
              <li>Dolby Atmos Audio</li>
              <li>Unlimited Downloads</li>
            </ul>
          </div>
        )}

        <div className="buttons">
          <button
            className="upgrade-btn"
            onClick={upgradePlan}
            disabled={plan === "Premium"}
          >
            {plan === "Premium"
              ? "Premium Activated"
              : "Upgrade Plan"}
          </button>

          <button
            className="pause-btn"
            onClick={pauseSubscription}
          >
            Pause
          </button>

          <button
            className="resume-btn"
            onClick={resumeSubscription}
          >
            Resume
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;