import React from "react";
import './Testimonials.css'

const reviews = [
  {
    name: "Piyush",
    company: "Compass Group",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    text: "Truein is robust, reliable, and works as promised. I have implemented Truein in my previous and current companies."
  },
  {
    name: "Rahul",
    company: "TechCorp",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    text: "The product is very intuitive and helps manage attendance and workforce tracking efficiently."
  },
  {
    name: "Sneha",
    company: "Innovate Pvt Ltd",
    img: "https://randomuser.me/api/portraits/women/21.jpg",
    text: "We improved operational efficiency after implementing this platform."
  },
  {
    name: "Amit",
    company: "FutureWorks",
    img: "https://randomuser.me/api/portraits/men/31.jpg",
    text: "Great product with excellent support team."
  },
  {
    name: "Divya",
    company: "NextGen Systems",
    img: "https://randomuser.me/api/portraits/women/32.jpg",
    text: "The automation features are amazing."
  },
  {
    name: "Kiran",
    company: "Smart Solutions",
    img: "https://randomuser.me/api/portraits/men/33.jpg",
    text: "A reliable platform for managing workforce attendance."
  },
  {
    name: "Anjali",
    company: "GrowthLabs",
    img: "https://randomuser.me/api/portraits/women/34.jpg",
    text: "The UI is very simple and easy for our team."
  },
  {
    name: "Vikram",
    company: "Alpha Industries",
    img: "https://randomuser.me/api/portraits/men/35.jpg",
    text: "Highly scalable and perfect for companies."
  },
  {
    name: "Meera",
    company: "DigitalHub",
    img: "https://randomuser.me/api/portraits/women/36.jpg",
    text: "We integrated it across multiple locations."
  },
  {
    name: "Arjun",
    company: "GlobalTech",
    img: "https://randomuser.me/api/portraits/men/37.jpg",
    text: "A must-have tool for workforce management."
  }
];

export default function Testimonials() {
  return (
    <div className="container py-5">

      {/* Stats Section */}

      <div className="row text-center mb-5">

        <div className="col-md-4" data-aos="fade-up">
          <h2 className="text-warning fw-bold">128+</h2>
          <p>Live working sites</p>
        </div>

        <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
          <h2 className="text-warning fw-bold">↓ 90%</h2>
          <p>Attendance fraud</p>
        </div>

        <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
          <h2 className="text-warning fw-bold">₹14 Cr</h2>
          <p>Monthly savings</p>
        </div>

      </div>

      {/* Carousel */}

      <div
        id="testimonialCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="2000"
      >

        <div className="carousel-inner">

          {reviews.map((review, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <div className="card border-primary rounded-4 shadow-sm p-4">

                <div className="row align-items-center">

                  <div className="col-md-3 text-center mb-3 mb-md-0">
                    <img
                      src={review.img}
                      alt={review.name}
                      className="rounded-circle"
                      width="80"
                      height="80"
                    />
                    <h6 className="mt-2 mb-0" >{review.name}</h6>
                    <small className="text-muted" style={{marginLeft:-10}}></small>
                  </div>

                  <div className="col-md-9" >
                    <p className="fs-5 mb-0" >
                      “{review.text}”
                    </p>
                  </div>

                </div>

              </div>
            </div>
          ))}

        </div>


        {/* LEFT ARROW */}

        <button
          className="carousel-control-prev custom-arrow"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>


        {/* RIGHT ARROW */}

        <button
          className="carousel-control-next custom-arrow"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>


        {/* DOTS */}

        {/* <div className="carousel-indicators">

          {reviews.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
            ></button>
          ))}

        </div> */}

      </div>
    </div>
  );
}