import "./CompanySlider.css";
import img1 from '../../assets/download.png';
import img2 from '../../assets/company2.png';
import img3 from '../../assets/company3.png';
import img4 from '../../assets/company4.png';
import img5 from '../../assets/company5.png';
import img6 from '../../assets/company6.png';
import img7 from '../../assets/company7.png';
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const companies = [img1, img2, img3, img4, img5, img6, img7];

export default function CompanySlider() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <div className="cs-wrapper">

      {/* left — heading */}
      <div className="cs-left" data-aos="fade-right">
        <span className="cs-eyebrow">Trusted Partners</span>
        <h2 className="cs-heading">
          Trusted by Top<br />
          <span className="cs-heading-accent">Enterprises</span><br />
          across Asia
        </h2>
        <div className="cs-line" />
      </div>

      {/* right — infinite slider */}
      <div className="cs-right" data-aos="fade-left">
        <div className="cs-fade-left" />
        <div className="cs-fade-right" />
        <div className="cs-track-wrap">
          <div className="cs-track">
            {[...companies, ...companies, ...companies].map((logo, i) => (
              <div className="cs-logo" key={i}>
                <img src={logo} alt="company logo" />
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}