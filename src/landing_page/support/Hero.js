import React from "react";
import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <div className="container-fluid">
      <div className="row p-5 bg-light">
        <div className="col-6 p-3 ">
          <h1 className="fw-semibold">Support Portal</h1>
        </div>
        <div className="col-6 text-end">
          <Link to="https://kite.zerodha.com/connect/login?sess_id=YSNgVbPC60gdi2JVlLi9v9v9j0CyPF66&api_key=supportportal"><button className="btn btn-primary">My ticket</button></Link>
        </div>
        <div className="row">
          <input
            type="text"
            placeholder="Eg: How Do I Open my account, How Do I activate my account"
            className="p-3  border-0 text-muted "
            required
          />
        </div>
      </div>
    </div>
  );
}
