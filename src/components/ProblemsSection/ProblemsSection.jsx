import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ProblemSection.css"; // Import the CSS file

import fraudImg from "../../assets/Dummy/dummy1.png";

const problems = [
  {
    title: "Buddy Punching And Time Fraud",
    desc: "Fraud Detection at Clock-in - Use AI-powered face recognition with fraud detection to block photo tricks, shared IDs, and proxy punches, so only genuine clock-ins reach your timesheets.",
    image: fraudImg,
  },
  {
    title: "Clock-ins Outside Work Site",
    desc: "Geofenced Clock-Ins from Approved Sites - Robust Face Recognition and Geofencing ensure employees can clock in only from approved locations, ensuring employees are at the right place and on time.",
    image: fraudImg,
  },
  {
    title: "Lack of Centralized Visibility",
    desc: "Centralized Workforce Insights with Truein - Gain transparency and control with Truein's centralized solution, offering real-time visibility across multiple sites. Eliminate the complexity of the attendance process for every location.",
    image: fraudImg,
  },
  {
    title: "Time Tracking by Jobs or Locations",
    desc: "Job-Based & Location-Based Time Tracking - Track time across multiple jobs, sites, shifts, and even staff categories for a clear view of where hours are logged.",
    image: fraudImg,
  },
  {
    title: "Poor Network On Sites",
    desc: "Offline Clock-ins – Let staff clock in on sites with poor or no network. Data is stored on the device and syncs automatically when connectivity is available, so remote locations are never missing from attendance.",
    image: fraudImg,
  },
  {
    title: "Temporary Sites and Workers",
    desc: "Instant Setup And Fast Onboarding- Truein's mobile-based solution lets you set up new sites instantly. Temporary workers can be onboarded within seconds via a kiosk right at the site.",
    image: fraudImg,
  },
  {
    title: "Manual Timesheet Fixes",
    desc: "Smart Capture Rules - Truein reduces manual edits by auto-flagging late, off-site, duplicate, and missing punches at clock-in, so supervisors review only exceptions and timesheets stay clean and payroll ready.",
    image: fraudImg,
  },
];

export default function ProblemSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
    });
  }, []);

  return (
    <div className="container problems-section py-5">
      <h2 className="section-title" data-aos="fade-up">
        Problems That Haajri.in Solves
      </h2>

      <div className="row g-4">
        {/* LEFT TABS */}
        <div className="col-lg-4 col-md-5" data-aos="fade-right">
          <div className="problems-scroll-container">
            {problems.map((item, index) => (
              <div
                key={index}
                onClick={() => setActive(index)}
                className={`problem-item ${
                  active === index ? "active-problem" : ""
                }`}
              >
                <h6 className="mb-0">{item.title}</h6>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-lg-8 col-md-7" data-aos="fade-left">
          <div className="content-card">
            <h3 className="right-head">
              {problems[active].title}
            </h3>

            <p className="description-text">
              {problems[active].desc}
            </p>

            <div className="image-container">
              <img
                src={problems[active].image}
                alt={problems[active].title}
                className="problem-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}