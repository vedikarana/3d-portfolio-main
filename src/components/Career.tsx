import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Portfolio Advisor</h4>
                <h5>Rana Wealth</h5>
              </div>

              <h3>NOW</h3>
            </div>

            <p>
              At Rana Wealth, I advise clients on multi-asset portfolio
              construction, risk profiling, SIP planning, and long-term
              wealth strategies using data-driven analysis and SEBI-compliant
              investment recommendations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;