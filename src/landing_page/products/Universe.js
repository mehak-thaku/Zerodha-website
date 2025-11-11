import React from "react";
export default function Universe() {
  return (
    <div className="container">
      <div className="row">
        <h4 className="text-muted text-center mt-5 m-2 p-5">
          Want to know more about our technology stack? Check out the{" "}
          <a
            href="https://zerodha.tech"
            target="_blank"
            rel="noopener noreferrer"
          >
            Zerodha.tech
          </a>{" "}
          blog.
        </h4>
        <div className="text-center">
          <h2 className="text-base mt-5">The Zerodha Universe</h2>
          <p className="text-muted m-3">
            Extend your trading and investment experience even further with our
            partner platforms{" "}
          </p>

          <div className="row m-5 mt-5">
            <div className="col-4 p-5 ">
              <img
                src="Media/images/ZerodhaFundhouse.png"
                alt="Zerodha"
                style={{ width: "90%", marginBottom: "20px" }}
              />
              <span className="Linked">
                <a
                  href="https://www.zerodhafundhouse.com/"
                  className="text-muted"
                >
                  Our asset management venture that is creating simple and
                  transparent index funds to help you save for your goals.
                </a>
              </span>
            </div>

            <div className="col-4 p-5">
              <img
                src="Media/images/streakLogo.png"
                alt="Zerodha"
                style={{ width: "80%", marginBottom: "20px" }}
              />
              <span className="Linked">
                <a href="https://www.streak.tech/home" className="text-muted">
                  Options trading platform that lets you create strategies,
                  analyze positions, and examine data points like open interest,
                  FII/DII, and more.
                </a>
              </span>
            </div>

            <div className="col-4 p-5">
              <img
                src="Media/images/sensibullLogo.svg"
                alt="Zerodha"
                style={{ width: "90%", marginBottom: "35px" }}
              />
              <span className="Linked">
                <a href="https://sensibull.com/" className="text-muted">
                  Our asset management venture that is creating simple and
                  transparent index funds to help you save for your goals.
                </a>
              </span>
            </div>

            <div className="col-4 p-5">
              <img
                src="Media/images/dittoLogo.png"
                alt="Zerodha"
                style={{ width: "80%", marginBottom: "30px" }}
              />
              <span className="Linked">
                <a href="https://sensibull.com/" className="text-muted">
                  analyze positions, and examine data points like open interest,
                  FII/DII, and more.
                </a>
              </span>
            </div>

            <div className="col-4 p-5">
              <img
                src="Media/images/smallcaseLogo.png"
                alt="Zerodha"
                style={{ width: "100%", marginBottom: "35px" }}
              />
              <span className="Linked">
                <a href="https://sensibull.com/" className="text-muted">
                  Our asset management venture that is creating simple and
                  transparent index funds to help you save for your goals.
                </a>
              </span>
            </div>

            <div className="col-4 p-5">
              <img
                src="Media/images/tijori.svg"
                alt="Zerodha"
                style={{ width: "80%", marginBottom: "30px" }}
              />
              <span className="Linked">
                <a href="https://sensibull.com/" className="text-muted">
                  Options trading platform that lets you create strategies,
                  analyze positions, and examine data points like open interest,
                  FII/DII, and more.
                </a>
              </span>
            </div>
            <div>
                <button className="btn btn-primary px-4 py-2 mb-4" type="button">Signup Now</button>
            </div>
          </div>
           
        </div>
      </div>
    </div>
  );
}
