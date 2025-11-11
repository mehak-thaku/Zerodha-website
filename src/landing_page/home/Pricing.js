import React from "react";

function Pricing() {
  return (
    <div className="container">
      <div className="row mt-3">
        <div className="col-4 p-3">
          <h2 className="mb-4">Unbeatable pricing</h2>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.{" "}
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See Pricing <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
        <div className="col-2"></div>
        <div className="col-6 p-3">
          <div className="row text-center">
            <div className="col border p-2">
              <h1 className="fw-bold display-2 mb-3 text-warning">₹0</h1>
              <p className="text-muted">
                Free equity delivery and direct mutual funds
              </p>
            </div>
            <div className="col border p-2">
              <h1 className="fw-bold display-2 mb-3 text-warning">₹20</h1>
              <p className="text-muted">Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
