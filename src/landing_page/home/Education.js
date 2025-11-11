import React from "react";

function Education() {
  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-6 p-2">
          <img
            src="Media/images/education.svg"
            alt="education" style={{width: "400px"}}
            className="img-fluid"
          />
        </div>
        <div className="col-6 p-3 mt-5">
          <h2 className="mb-4">Free and open market education</h2>
          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            Varsity <i class="fa-solid fa-arrow-right-long"></i>
          </a>
          <p className="mt-5 text-muted">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.{" "}
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            TradingQ&A <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
