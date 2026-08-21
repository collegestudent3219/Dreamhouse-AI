import { useState } from "react";

function Planning({ onBack }) {
  const [income, setIncome] = useState("");
  const [budget, setBudget] = useState("");
  const [interest, setInterest] = useState("furniture");
  const [result, setResult] = useState(null);

  function getRecommendations() {
    if (!income || !budget) {
      alert("Please enter your monthly income and home budget.");
      return;
    }

    const monthlyIncome = Number(income);
    const totalBudget = Number(budget);

    if (monthlyIncome <= 0 || totalBudget <= 0) {
      alert("Please enter valid amounts.");
      return;
    }

    let percentages;

    if (interest === "furniture") {
      percentages = {
        main: 0.20,
        second: 0.10,
        third: 0.08,
        fourth: 0.07,
        remaining: 0.55,
      };
    } else if (interest === "kitchen") {
      percentages = {
        main: 0.25,
        second: 0.15,
        third: 0.10,
        fourth: 0.05,
        remaining: 0.45,
      };
    } else if (interest === "bedroom") {
      percentages = {
        main: 0.18,
        second: 0.12,
        third: 0.10,
        fourth: 0.08,
        remaining: 0.52,
      };
    } else if (interest === "electronics") {
      percentages = {
        main: 0.15,
        second: 0.12,
        third: 0.10,
        fourth: 0.08,
        remaining: 0.55,
      };
    } else {
      percentages = {
        main: 0.20,
        second: 0.20,
        third: 0.15,
        fourth: 0.10,
        remaining: 0.35,
      };
    }

    const monthlySavingCapacity = monthlyIncome * 0.30;

    let monthsNeeded = Math.ceil(
      totalBudget / monthlySavingCapacity
    );

    if (!isFinite(monthsNeeded)) {
      monthsNeeded = 0;
    }

    let items;

    if (interest === "furniture") {
      items = [
        ["🛋️ Living Room Furniture", percentages.main],
        ["🛏️ Bedroom Furniture", percentages.second],
        ["🪑 Dining & Chairs", percentages.third],
        ["🗄️ Storage", percentages.fourth],
      ];
    } else if (interest === "kitchen") {
      items = [
        ["🍳 Kitchen Setup", percentages.main],
        ["🔥 Kitchen Appliances", percentages.second],
        ["🗄️ Storage & Cabinets", percentages.third],
        ["🍽️ Dining Items", percentages.fourth],
      ];
    } else if (interest === "bedroom") {
      items = [
        ["🛏️ Bed & Mattress", percentages.main],
        ["🚪 Wardrobe", percentages.second],
        ["💡 Lighting", percentages.third],
        ["🪞 Bedroom Accessories", percentages.fourth],
      ];
    } else if (interest === "electronics") {
      items = [
        ["📺 Television", percentages.main],
        ["❄️ Home Appliances", percentages.second],
        ["💻 Electronics", percentages.third],
        ["💡 Smart Devices", percentages.fourth],
      ];
    } else {
      items = [
        ["🛋️ Furniture", percentages.main],
        ["🍳 Kitchen", percentages.second],
        ["🛏️ Bedroom", percentages.third],
        ["📺 Electronics", percentages.fourth],
      ];
    }

    const recommendations = items.map(([name, percentage]) => ({
      name,
      amount: Math.round(totalBudget * percentage),
    }));

    const usedBudget = recommendations.reduce(
      (total, item) => total + item.amount,
      0
    );

    const remainingBudget = totalBudget - usedBudget;

    let message = "";

    if (totalBudget > monthlyIncome * 24) {
      message =
        "⚠️ Your home budget is quite high compared with your monthly income. Consider increasing your savings period or reducing the budget.";
    } else if (totalBudget <= monthlyIncome * 12) {
      message =
        "✅ Your budget looks manageable compared with your monthly income.";
    } else {
      message =
        "💡 Your budget is reasonable, but planning your savings carefully will help.";
    }

    setResult({
      monthlyIncome,
      totalBudget,
      recommendations,
      usedBudget,
      remainingBudget,
      monthsNeeded,
      message,
      interest,
    });
  }

  function resetPlan() {
    setIncome("");
    setBudget("");
    setInterest("furniture");
    setResult(null);
  }

  return (
    <div className="planning-page">
      <div className="planning-container">

        <button className="back-button" onClick={onBack}>
          ← Back to Home
        </button>

        {!result ? (
          <div className="planning-card">
            <div className="planning-icon">🏠</div>

            <h1>Let's Plan Your Dream Home</h1>

            <p className="planning-subtitle">
              Tell us about your income, budget and interests.
              We'll create a smart home plan for you.
            </p>

            <div className="form-group">
              <label>Monthly Income</label>

              <div className="input-wrapper">
                <span>₹</span>

                <input
                  type="number"
                  value={income}
                  placeholder="Example: 30000"
                  onChange={(e) => setIncome(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Total Home Budget</label>

              <div className="input-wrapper">
                <span>₹</span>

                <input
                  type="number"
                  value={budget}
                  placeholder="Example: 500000"
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>What are you interested in?</label>

              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              >
                <option value="furniture">🛋️ Furniture</option>
                <option value="kitchen">🍳 Kitchen</option>
                <option value="bedroom">🛏️ Bedroom</option>
                <option value="electronics">📺 Electronics</option>
                <option value="complete">🏠 Complete Home</option>
              </select>
            </div>

            <button
              className="recommend-button"
              onClick={getRecommendations}
            >
              🤖 Generate My Home Plan
            </button>

            <p className="privacy-text">
              Your information is used only to create your home plan.
            </p>
          </div>
        ) : (
          <div className="result-container">

            <div className="result-header">
              <div>
                <p className="small-title">YOUR PERSONALIZED PLAN</p>

                <h1>Your Dream Home Plan ✨</h1>

                <p>
                  Based on your income, budget and interests.
                </p>
              </div>

              <div className="result-emoji">🏡</div>
            </div>

            <div className="summary-cards">
              <div className="summary-card">
                <span>Monthly Income</span>
                <strong>₹{monthlyNumber(result.monthlyIncome)}</strong>
              </div>

              <div className="summary-card">
                <span>Home Budget</span>
                <strong>₹{monthlyNumber(result.totalBudget)}</strong>
              </div>

              <div className="summary-card">
                <span>Estimated Saving Time</span>
                <strong>{result.monthsNeeded} months</strong>
              </div>
            </div>

            <div className="result-grid">

              <div className="recommendation-list">
                <h2>Recommended Budget</h2>

                {result.recommendations.map((item, index) => (
                  <div className="recommendation-item" key={index}>
                    <span>{item.name}</span>

                    <strong>
                      ₹{monthlyNumber(item.amount)}
                    </strong>
                  </div>
                ))}

                <div className="recommendation-item remaining">
                  <span>💰 Remaining / Emergency Fund</span>

                  <strong>
                    ₹{monthlyNumber(result.remainingBudget)}
                  </strong>
                </div>
              </div>

              <div className="ai-card">
                <div className="ai-title">
                  <span>🤖</span>
                  <h2>DreamHouse AI Suggestion</h2>
                </div>

                <p>{result.message}</p>

                <div className="ai-tip">
                  💡 <strong>Smart Tip:</strong> Keep an emergency
                  fund instead of spending your entire budget on
                  home items.
                </div>
              </div>
            </div>

            <div className="result-actions">
              <button
                className="main-button"
                onClick={resetPlan}
              >
                🔄 Create Another Plan
              </button>

              <button
                className="secondary-button"
                onClick={onBack}
              >
                🏠 Back to Home
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

function monthlyNumber(number) {
  return new Intl.NumberFormat("en-IN").format(number);
}

export default Planning;