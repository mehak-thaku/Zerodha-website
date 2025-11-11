import React, { useState } from "react";
function Team() {
  
  return (
    <div className="container">
      <div className="row">
        <h2 className="text-center mb-5">People</h2>
        <div className="col-6 text-center text-muted p-5">
          <img
            src="Media/images/nithinKamath.jpg"
            alt="profile"
            style={{ width: "67%", borderRadius: "100%" }}
          />
          <h4 className="m-3">Nithin Kamath</h4>
          <p>Founder, CEO</p>
        </div>
        <div className="col-6 p-5 mt-4 text-muted" style={{fontSize:"1.1rem", lineHeight:"1.7rem"}}>
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.{" "}
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).{" "}
          </p>
          <p>Playing basketball is his zen.</p>
          <p className="Linked">
            Connect on <a href="#">Homepage</a> /
            <a href="#">TradingQnA</a> /
            <a href="#">Twitter</a> 
          </p>
        </div>
      </div>
           {/* we making second row in this container for making team members */}
        <div className="row text-center mt-5">
          <div className="col-4">
            <img src="Media/images/Nikhil.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Nikhil kamath</h5>
             <p>Co-founder & CFO</p>
             {/* bio toggle button */}
            <span className="text-base font-semibold">Bio</span>
          </div>
          <div className="col-4">
             <img src="Media/images/Kailash.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Dr. Kailash Nadh</h5>
             <p>CTO</p>
          </div>
          <div className="col-4"> <img src="Media/images/Venu.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Venu Madhav</h5>
             <p>COO</p>
          </div>
        </div>
        {/* 3rd row */}
           <div className="row text-center mt-5">
          <div className="col-4">
            <img src="Media/images/Hanan.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Hanan Delvi</h5>
             <p>CCO</p>
          </div>
          <div className="col-4">
             <img src="Media/images/Seema.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Seema Patil</h5>
             <p>Director</p>
          </div>
          <div className="col-4"> <img src="Media/images/Karthik.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Karthik Rangappa</h5>
             <p>Chief of Education</p>
          </div>
        </div>
         {/* 3rd row */}
           <div className="row text-center mt-5 mb-5">
          <div className="col-4">
            <img src="Media/images/Austin.jpg" alt="member img" style={{width:"60%", borderRadius:"100%", marginBottom:"20px"}}/>
             <h5>Austin Prakesh</h5>
             <p>Director Strategy</p>
        </div>
        </div>
        </div>
  
  );
}

export default Team;
