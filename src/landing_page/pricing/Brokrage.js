import React from "react";
export default function Brokerage() {
  return (
    <div className="container">
      <div className="row p-4 " style={{lineHeight:"2.4rem"}}>
        <div className="col-8 p-5">
          <h4 className="Linked">
            <a href="#">NRI brokerage charges</a>
          </h4>
          <div className="text-start mt-5 fs-6 ">
          <ul className="p-2" > 
            <li>
              For a non-PIS account, 0.5% or ₹50 per executed order for equity
              and F&O (whichever is lower)
            </li>
            <li>
              For a PIS account, 0.5% or ₹200 per executed order for equity
              (whichever is lower).{" "}
            </li>
            <li>
              ₹500 + GST as yearly account maintenance charges (AMC) charges.{" "}
            </li>
          </ul>
          <p>Margin Trading Facility (MTF)</p>
          <ul>
            <li>
              MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount.
              The interest is applied from T+1 day until the day MTF stocks are
              sold.
            </li>
            <li>
              MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.
            </li>
            <li>
              MTF pledge charge: ₹15 + GST per pledge and unpledge request per
              ISIN.
            </li>
          </ul>
          </div>
        </div>
        <div className="col-4 p-5">
          <h4 className="Linked">
            <a href="#">List of Charges</a>
          </h4>
        </div>
      </div>
    </div>
  );
}
