import React from "react";
export default function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5 text-center ">
        <h2 className="fw-semibold">Charges</h2>
        <p className="fs-5 m-2 text-muted">List of all charges and taxes</p>
      </div>
      <div className="row border-top mt-5 p-2">
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/pricingEquity.svg"
            alt="member img"
            style={{ width: "80%", marginBottom: "20px" }}
          />
          <div className="text-center m-2">
            <h3>Free equity delivery</h3>
            <p className="p-2 text-muted">
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.{" "}
            </p>
          </div>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/intradayTrades.svg"
            alt="member img"
            style={{ width: "80%",  marginBottom: "20px" }}
          />
          <div className="text-center m-2">
            <h3>Intraday and F&O trades</h3>
            <p className="p-2 text-muted">
              Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades
            </p>
          </div>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/pricing0.svg"
            alt="member img"
            style={{ width: "80%", marginBottom: "20px" }}
          />
          <div className="text-center m-2">
            <h3>Free direct MF</h3>
            <p className="p-2 text-muted">
             All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges. 
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
