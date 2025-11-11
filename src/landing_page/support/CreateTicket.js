import React from "react";
export default function CreateTicket() {
  return (
    <div className="conatiner p-3">
      <div className="row m-3 p-5">
        <h3 className="mb-3 p-2">To create a ticket,select a relevent topic</h3>
        <div className="col-4 p-3 Linked list-unstyled fs-5">
          <p>
            <i class="fa-solid fa-circle-plus"></i>Account Opening
          </p>
          <div className="fs-6 p-2 text-muted Links">
            <li>
              <a href="#">Offline Account Opening</a>
            </li>
            <li>
              <a href="#">Company ,Partnership and HUF Account</a>
            </li>
            <li>
              <a href="#">NRI Account Opening</a>
            </li>
            <li>
              <a href="#">Charges At Zerodha</a>
            </li>
            <li>
              <a href="#">Getting Started</a>
            </li>
          </div>
        </div>
        <div className="col-4 p-3 Linked list-unstyled fs-5">
          <p>
            <i class="fa-solid fa-user-plus"></i>Your Zerodha Account
          </p>
          <div className="fs-6 p-2 text-muted Links">
            <li>
              <a href="#">Login Credentials</a>
            </li>
            <li>
              <a href="#">Account Modification</a>
            </li>
            <li>
              <a href="#">DP ID and Bank Details</a>
            </li>
            <li>
              <a href="#">Your profile</a>
            </li>
            <li>
              <a href="#">Transfer and Conversion of shares</a>
            </li>
          </div>
        </div>
        <div className="col-4 p-3 Linked fs-5 list-unstyled">
          <p>
            <i class="fa-solid fa-square-poll-vertical"></i> Zerodha Account
          </p>
          <div className="fs-6 p-2 text-muted Links">
            <li>
              <a href="#">Product and Order Types</a>
            </li>
            <li>
              <a href="#">Kite Web and Mobiles</a>
            </li>
            <li>
              <a href="#">Trading FAQs</a>
            </li>
            <li>
              <a href="#">Corporate Actions</a>
            </li>
            <li>
              <a href="#">Kite API</a>
            </li>
          </div>
        </div>
        <div className="row mt-5">
        <div className="col-4 p-3 Linked fs-5 list-unstyled">
          <p>
            <i class="fa-solid fa-calendar-day"></i>Funds
          </p>
          <div className="fs-6 p-2 text-muted Links">
            <li>
              <a href="#">Adding Funds</a>
            </li>
            <li>
              <a href="#">Funds Withdrawal</a>
            </li>
            <li>
              <a href="#">eMandates</a>
            </li>
            <li>
              <a href="#">Adding Bank Accounts</a>
            </li>
            <li>
              <a href="#">Kite API</a>
            </li>
          </div>
        </div>
        <div className="col-4 p-3 Linked fs-5 list-unstyled">
          <p>
            <i class="fa-solid fa-circle-notch"></i>Console
          </p>
          <div className="fs-6 p-2 text-muted Links">
            <li>
              <a href="#">Report</a>
            </li>
            <li>
              <a href="#">Ledger</a>
            </li>
            <li>
              <a href="#">Portfolio</a>
            </li>
            <li>
              <a href="#">60 days Challenge</a>
            </li>
            <li>
              <a href="#">IPO</a>
            </li>
                        <li>
              <a href="#">Referral program</a>
            </li>
          </div>
        </div>
        <div className="col-4 p-3 Linked fs-5 list-unstyled">
          <p>
            <i class="fa-solid fa-coins"></i>Coin
          </p>
          <div className="fs-6 p-2 text-muted Links">
            <li>
              <a href="#">Understanding Mutual Funds</a>
            </li>
            <li>
              <a href="#">About Coin</a>
            </li>
            <li>
              <a href="#">Buying and Selling through coin</a>
            </li>
            <li>
              <a href="#">Coin App</a>
            </li>
            <li>
              <a href="#">Moving to coin</a>
            </li>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
