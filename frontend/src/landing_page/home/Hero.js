import React from "react";

function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <div className="row text-center fade-in">
          <div className="col-12">
            <img
              src="media/images/homeHero.png"
              alt="Hero Image"
              className="mb-4"
              style={{ maxWidth: "100%", height: "auto" }}
            />
            <h1 className="mt-4 mb-3">Invest in everything</h1>
            <p className="mb-4 fs-5">
              Online platform to invest in stocks, derivatives, mutual funds, and more
            </p>
            <button
              className="btn btn-primary btn-lg px-5 py-3 shadow"
              style={{ fontSize: "1.1rem", fontWeight: "600" }}
            >
              Signup Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
