import React from "react";
import { Navbar } from "../../components/navbar";

export const About = () => {
  return (
    <>
      <Navbar />
      <div className="container pt-2 mt-2">
        <div className="card mb-3">
          <img
            src="https://sweetievulgar.com/wp-content/uploads/trendy.jpg"
            className="card-img-top"
            alt="Imagen 1"
          />
          <div className="card-body">
            <p className="card-text text-center fw-bold">
              Somos una empresa comprometida con el bienestar y la belleza, ofreciendo productos de alta calidad.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
