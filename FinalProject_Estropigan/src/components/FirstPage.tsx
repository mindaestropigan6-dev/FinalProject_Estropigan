import React from 'react';
import '../styles/FirstPage.css';

interface StartingPageProps {
  onGetStarted: () => void;
}

const StartingPage: React.FC<StartingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="landing-wrapper">
      <div className="landing-container">
        <div className="overlay">
          <div className="left-section">
            <h1 className="title">Conference Expense Planner</h1>
            <p className="subtitle">Plan your next major event with ease and confidence!</p>
            <button className="get-started" onClick={onGetStarted}>
              Get Started
            </button>
          </div>
          <div className="right-section">
            <p>
              Welcome to <strong>BudgetEase Solutions</strong>, your reliable partner in simplifying budgeting and financial planning.
              We provide intuitive and accessible solutions tailored for individuals, professionals, and businesses alike.
            </p>
            <p>
              Our platform enhances financial awareness, clarity in planning, and offers a streamlined experience for organizing conferences and events.
            </p>
            <p>
              Experience the ease of managing expenses with powerful tools that support your financial goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartingPage;
