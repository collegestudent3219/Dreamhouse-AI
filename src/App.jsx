import { useState } from "react";
import Planning from "./planning";
import "./App.css";

function App() {
  const [showPlanning, setShowPlanning] = useState(false);

  return (
    <>
      {showPlanning ? (
        <Planning onBack={() => setShowPlanning(false)} />
      ) : (
        <div className="app">
          <nav className="navbar">
            <div className="logo">
              🏠 DreamHouse <span>AI</span>
            </div>

            <div className="nav-links">
              <span>Home</span>
              <span>How It Works</span>
              <span>About</span>
            </div>

            <button
              className="nav-button"
              onClick={() => setShowPlanning(true)}
            >
              Start Planning
            </button>
          </nav>

          <main className="hero">
            <div className="hero-text">
              <p className="small-title">SMART HOME PLANNING</p>

              <h1>
                Build Your Dream Home
                <br />
                <span>Within Your Budget</span>
              </h1>

              <p className="hero-description">
                Tell us your income, home budget and interests.
                DreamHouse AI creates a personalized plan for
                your new home.
              </p>

              <button
                className="main-button"
                onClick={() => setShowPlanning(true)}
              >
                Start Planning →
              </button>

              <div className="features">
                <div>
                  <strong>💰</strong>
                  <span>Budget Friendly</span>
                </div>

                <div>
                  <strong>🤖</strong>
                  <span>Smart Suggestions</span>
                </div>

                <div>
                  <strong>🏠</strong>
                  <span>Home Planning</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="house-icon">🏡</div>

              <h2>Your Dream Home</h2>

              <p>
                Smart planning for a comfortable
                and affordable home.
              </p>

              <div className="mini-card">
                <span>Monthly Budget</span>
                <strong>₹30,000</strong>
              </div>

              <div className="mini-card">
                <span>Smart Planning</span>
                <strong>✨ AI Powered</strong>
              </div>
            </div>
          </main>

          <section className="how-section">
            <p className="small-title">HOW IT WORKS</p>

            <h2>Plan Your Home in 3 Simple Steps</h2>

            <div className="steps">
              <div className="step">
                <div>1</div>
                <h3>Enter Your Details</h3>
                <p>Tell us your income and total home budget.</p>
              </div>

              <div className="step">
                <div>2</div>
                <h3>Choose Your Interest</h3>
                <p>Select furniture, kitchen, bedroom or electronics.</p>
              </div>

              <div className="step">
                <div>3</div>
                <h3>Get Your Plan</h3>
                <p>Receive a smart budget-based home recommendation.</p>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default App;