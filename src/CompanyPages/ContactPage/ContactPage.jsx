import React, { useEffect, useState } from 'react';

const ContactPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', company: '', role: '', sites: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--gold:#deb749;--gold-light:#f5d980;--gold-dark:#b8922a;--gold-pale:#fdf8ec;--gold-muted:rgba(222,183,73,0.12);--ink:#1a1208;--ink-mid:#3d2e0f;--ink-soft:#7a6030;--white:#ffffff;--surface:#fefcf5;--border:rgba(222,183,73,0.25);}
        *{box-sizing:border-box;margin:0;padding:0;}
        .contact-page{font-family:'Plus Jakarta Sans',sans-serif;color:var(--ink);background:var(--surface);overflow-x:hidden;}

        .hero{min-height:70vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:140px 24px 80px;position:relative;background:var(--ink);overflow:hidden;}
        .hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 55% at 50% 0%,rgba(222,183,73,0.16) 0%,transparent 65%);}
        .hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);}
        .hero h1{font-family:'Fraunces',serif;font-size:clamp(3rem,7vw,5.5rem);font-weight:900;line-height:1.05;color:var(--white);margin-bottom:24px;letter-spacing:-1px;}
        .hero h1 em{font-style:italic;color:var(--gold);}
        .hero p{font-size:clamp(1rem,2vw,1.25rem);color:rgba(255,255,255,0.6);max-width:640px;margin:0 auto;line-height:1.75;}

        .section{padding:100px 24px;}
        .container{max-width:1200px;margin:0 auto;}
        .eyebrow{display:inline-block;padding:6px 16px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;color:var(--gold-dark);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .eyebrow-dark{display:inline-block;padding:6px 16px;background:rgba(222,183,73,0.15);border:1px solid rgba(222,183,73,0.3);border-radius:100px;color:var(--gold-light);font-size:0.78rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:20px;}
        .sec-title{font-family:'Fraunces',serif;font-size:clamp(2rem,4vw,3.2rem);font-weight:900;color:var(--ink);line-height:1.12;margin-bottom:16px;}
        .sec-title em{font-style:italic;color:var(--gold-dark);}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;}
        @media(max-width:900px){.two-col{grid-template-columns:1fr;gap:56px;}}

        /* CHANNELS */
        .channels-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:64px;}
        @media(max-width:700px){.channels-grid{grid-template-columns:1fr;}}
        .channel-card{background:var(--white);border:1px solid var(--border);border-radius:18px;padding:28px;transition:all 0.3s;}
        .channel-card:hover{border-color:var(--gold);box-shadow:0 12px 32px rgba(0,0,0,0.06);transform:translateY(-3px);}
        .ch-icon{width:52px;height:52px;background:var(--gold-muted);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;margin-bottom:18px;}
        .ch-title{font-family:'Fraunces',serif;font-size:1.2rem;font-weight:700;color:var(--ink);margin-bottom:8px;}
        .ch-desc{color:var(--ink-soft);font-size:0.9rem;line-height:1.65;margin-bottom:14px;}
        .ch-link{color:var(--gold-dark);font-weight:700;text-decoration:none;font-size:0.95rem;display:flex;align-items:center;gap:4px;}
        .ch-link:hover{color:var(--ink);}

        /* FORM */
        .form-container{background:var(--white);border-radius:24px;padding:48px;box-shadow:0 20px 60px rgba(0,0,0,0.06);border:1px solid var(--border);}
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:18px;}
        @media(max-width:600px){.form-row{grid-template-columns:1fr;}}
        .input-group{margin-bottom:20px;}
        .input-group label{display:block;font-weight:700;margin-bottom:8px;color:var(--ink);font-size:0.9rem;}
        .form-input{width:100%;padding:14px 18px;border-radius:10px;border:1px solid #d4c9a8;font-family:'Plus Jakarta Sans',sans-serif;font-size:0.97rem;color:var(--ink);background:#fafaf6;transition:all 0.25s;outline:none;}
        .form-input:focus{border-color:var(--gold);background:var(--white);box-shadow:0 0 0 3px rgba(222,183,73,0.15);}
        select.form-input{cursor:pointer;}
        textarea.form-input{resize:vertical;min-height:120px;}
        .form-submit{width:100%;padding:18px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:1.05rem;color:var(--ink);background:var(--gold);border-radius:10px;border:none;cursor:pointer;transition:all 0.25s;margin-top:8px;}
        .form-submit:hover{background:var(--gold-light);box-shadow:0 10px 28px rgba(222,183,73,0.35);transform:translateY(-2px);}
        .success-box{text-align:center;padding:60px 40px;}
        .success-icon{font-size:4rem;margin-bottom:20px;}
        .success-box h3{font-family:'Fraunces',serif;font-size:2rem;color:var(--ink);margin-bottom:12px;}
        .success-box p{color:var(--ink-soft);font-size:1.05rem;line-height:1.7;}

        /* OFFICE */
        .office-section{background:var(--gold-pale);}
        .office-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:56px;}
        @media(max-width:700px){.office-grid{grid-template-columns:1fr;}}
        .office-card{background:var(--white);border:1px solid var(--border);border-radius:20px;overflow:hidden;}
        .office-img{height:220px;overflow:hidden;}
        .office-img img{width:100%;height:100%;object-fit:cover;}
        .office-info{padding:28px;}
        .office-city{font-family:'Fraunces',serif;font-size:1.4rem;font-weight:700;color:var(--ink);margin-bottom:10px;}
        .office-type{display:inline-block;padding:3px 12px;background:var(--gold-muted);border:1px solid var(--border);border-radius:100px;font-size:0.75rem;font-weight:700;color:var(--gold-dark);margin-bottom:14px;}
        .office-info p{color:var(--ink-soft);font-size:0.9rem;line-height:1.7;}

        /* FAQ */
        .faq-section{background:var(--ink);}
        .faq-list{display:flex;flex-direction:column;gap:16px;margin-top:56px;max-width:800px;margin-left:auto;margin-right:auto;}
        .faq-item{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;overflow:hidden;}
        .faq-q{padding:22px 24px;font-weight:700;color:var(--white);cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-size:1.02rem;}
        .faq-a{padding:0 24px 22px;color:rgba(255,255,255,0.5);font-size:0.93rem;line-height:1.7;}
      `}</style>

      <div className="contact-page">

        {/* HERO */}
        <section className="hero">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
            <h1>Let's Start a <em>Conversation</em></h1>
            <p>Whether you want to deploy Haajri across your sites, integrate with our APIs, explore a partnership, or just say hello—our team is responsive and ready.</p>
          </div>
        </section>

        {/* CHANNELS + FORM */}
        <section className="section" style={{ background: '#fff' }}>
          <div className="container">
            {/* Contact Channels */}
            <div className="channels-grid">
              {[
                { icon: '💼', title: 'Enterprise Sales', desc: 'Looking to deploy Haajri across your project sites? Let\'s discuss tailored enterprise pricing, implementation timelines, and pilot program structure.', email: 'sales@haajri.in', label: 'sales@haajri.in' },
                { icon: '🛠️', title: 'Technical Support', desc: 'Need assistance with your dashboard, hardware devices, API integrations, or data sync issues? Our tech team provides 24/7 support for enterprise clients.', email: 'support@haajri.in', label: 'support@haajri.in' },
                { icon: '🤝', title: 'Partnerships', desc: 'Interested in becoming a reseller, system integrator, or technology partner? Explore our tiered partner program with revenue share from 15 to 35%.', email: 'partners@haajri.in', label: 'partners@haajri.in' },
                { icon: '📰', title: 'Press & Media', desc: 'For PR inquiries, brand assets, leadership interview requests, or partnership announcements, reach out to our communications desk.', email: 'press@haajri.in', label: 'press@haajri.in' },
                { icon: '💡', title: 'Investor Relations', desc: 'Aligned with our mission of digitizing blue-collar workforce management in India and beyond? We welcome conversations with mission-aligned investors.', email: 'investors@vitorscape.in', label: 'investors@vitorscape.in' },
                { icon: '🎓', title: 'Careers', desc: 'Want to build the infrastructure that 450 million workers depend on? We hire for potential, values, and genuine excitement about this problem.', email: 'careers@haajri.in', label: 'careers@haajri.in' },
              ].map((ch, i) => (
                <div key={i} className="channel-card">
                  <div className="ch-icon">{ch.icon}</div>
                  <div className="ch-title">{ch.title}</div>
                  <p className="ch-desc">{ch.desc}</p>
                  <a href={`mailto:${ch.email}`} className="ch-link">{ch.label} →</a>
                </div>
              ))}
            </div>

            {/* Form + Office */}
            <div className="two-col">
              <div className="form-container">
                {!submitted ? (
                  <>
                    <span className="eyebrow">Send a Message</span>
                    <h2 className="sec-title">Tell Us About <em>Your Project</em></h2>
                    <p style={{ color: 'var(--ink-soft)', marginBottom: '32px', fontSize: '0.97rem', lineHeight: 1.7 }}>Fill out the form and we'll get back to you within 4 business hours. For urgent technical support, call our hotline: <strong>+91 98765 43210</strong></p>
                    <form onSubmit={handleSubmit}>
                      <div className="form-row">
                        <div className="input-group">
                          <label>First Name *</label>
                          <input name="firstName" type="text" className="form-input" placeholder="Arjun" value={formData.firstName} onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                          <label>Last Name *</label>
                          <input name="lastName" type="text" className="form-input" placeholder="Mehta" value={formData.lastName} onChange={handleChange} required />
                        </div>
                      </div>
                      <div className="input-group">
                        <label>Work Email *</label>
                        <input name="email" type="email" className="form-input" placeholder="arjun@company.com" value={formData.email} onChange={handleChange} required />
                      </div>
                      <div className="input-group">
                        <label>Company / Organization *</label>
                        <input name="company" type="text" className="form-input" placeholder="L&T Construction" value={formData.company} onChange={handleChange} required />
                      </div>
                      <div className="form-row">
                        <div className="input-group">
                          <label>Your Role</label>
                          <select name="role" className="form-input" value={formData.role} onChange={handleChange}>
                            <option value="">Select role</option>
                            <option>Project Director</option>
                            <option>HR / Compliance</option>
                            <option>Finance / CFO</option>
                            <option>IT / CTO</option>
                            <option>Procurement</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div className="input-group">
                          <label>Number of Active Sites</label>
                          <select name="sites" className="form-input" value={formData.sites} onChange={handleChange}>
                            <option value="">Select range</option>
                            <option>1–5 sites</option>
                            <option>6–20 sites</option>
                            <option>21–50 sites</option>
                            <option>50+ sites</option>
                          </select>
                        </div>
                      </div>
                      <div className="input-group">
                        <label>How Can We Help? *</label>
                        <textarea name="message" className="form-input" placeholder="Tell us about your current challenges—ghost workers, compliance issues, manual attendance, material losses—and we'll tailor our response." value={formData.message} onChange={handleChange} required></textarea>
                      </div>
                      <button type="submit" className="form-submit">Submit Request →</button>
                    </form>
                  </>
                ) : (
                  <div className="success-box">
                    <div className="success-icon">✅</div>
                    <h3>Message Received!</h3>
                    <p>Thank you, {formData.firstName}. Our team will review your message and respond to <strong>{formData.email}</strong> within 4 business hours.<br /><br />For immediate assistance, call: <strong>+91 98765 43210</strong></p>
                  </div>
                )}
              </div>

              <div>
                <span className="eyebrow">Response Time Commitment</span>
                <h2 className="sec-title">We Don't <em>Ghost</em> Prospects</h2>
                <p style={{ color: 'var(--ink-soft)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '32px' }}>Every inquiry gets a real human response. We know your time is valuable—so ours will be too.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                  {[
                    { type: 'Enterprise Sales Inquiry', time: '< 4 hours', color: '#22c55e' },
                    { type: 'Technical Support (Enterprise)', time: '< 2 hours', color: '#22c55e' },
                    { type: 'Partnership Inquiry', time: '< 24 hours', color: '#f59e0b' },
                    { type: 'Press & Media', time: '< 12 hours', color: '#22c55e' },
                    { type: 'General Inquiry', time: '< 48 hours', color: '#f59e0b' },
                  ].map((sla, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '12px' }}>
                      <span style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.93rem' }}>{sla.type}</span>
                      <span style={{ color: sla.color, fontWeight: 800, fontSize: '0.88rem', background: `${sla.color}18`, padding: '4px 12px', borderRadius: '100px', border: `1px solid ${sla.color}40` }}>{sla.time}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: 'var(--ink)', borderRadius: '20px', padding: '32px' }}>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.15rem', color: 'var(--gold)', fontWeight: 700, marginBottom: '12px' }}>Prefer to talk directly?</div>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '20px' }}>Our enterprise sales team is available Mon–Sat, 9am–7pm IST for direct calls.</p>
                  <a href="tel:+919876543210" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--gold)', color: 'var(--ink)', padding: '13px 28px', borderRadius: '10px', fontWeight: 800, textDecoration: 'none', fontSize: '1rem' }}>📞 +91 98765 43210</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OFFICES */}
        <section className="section office-section">
          <div className="container">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Our Offices</span>
              <h2 className="sec-title">Present Where <em>India Builds</em></h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '560px', margin: '0 auto' }}>Our offices are strategically located near India's highest-density construction and manufacturing clusters—so we're never far from a real customer site.</p>
            </div>
            <div className="office-grid">
              {[
                {
                  city: 'Gurugram (HQ)', type: 'Global Headquarters',
                  img: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                  address: 'Vitorscape Technologies Pvt. Ltd.\nCyber City Hub, Tower C, 9th Floor\nGurugram, Haryana 122002\nIndia',
                  phone: '+91 98765 43210',
                },
                {
                  city: 'Bangalore', type: 'Engineering & R&D Hub',
                  img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
                  address: 'Haajri Engineering Centre\nCorvus Tech Park, Whitefield\nBangalore, Karnataka 560066\nIndia',
                  phone: '+91 80 4567 8901',
                },
              ].map((o, i) => (
                <div key={i} className="office-card">
                  <div className="office-img">
                    <img src={o.img} alt={o.city} />
                  </div>
                  <div className="office-info">
                    <div className="office-type">{o.type}</div>
                    <div className="office-city">{o.city}</div>
                    <p style={{ whiteSpace: 'pre-line', marginBottom: '12px' }}>{o.address}</p>
                    <p><strong>Phone:</strong> {o.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
              <span className="eyebrow-dark">Common Questions</span>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: 'var(--white)', marginBottom: '16px' }}>Before You <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Reach Out</em></h2>
            </div>
            <div className="faq-list">
              {[
                { q: 'How quickly can Haajri be deployed across our sites?', a: 'For a standard enterprise deployment of 10 sites, our field implementation team completes full setup within 3–4 weeks. This includes hardware installation, worker face enrollment, system integration, and staff training. We\'ve done same-day pilots for single-site evaluations.' },
                { q: 'Do we need internet connectivity at every site?', a: 'No. Haajri is architected as offline-first. Our edge hardware operates fully independently without internet, storing all data locally. Sync to the cloud happens automatically whenever connectivity is available—via LTE, WiFi, or even a site engineer\'s phone hotspot.' },
                { q: 'Can Haajri integrate with our existing ERP or payroll system?', a: 'Yes. We have native integrations with SAP, Oracle HCM, Tally, Zoho People, GreyTip, Keka, and Procore. For custom ERPs, our REST API and webhook system allows bi-directional data sync with any system that exposes an API.' },
                { q: 'Is Haajri compliant with India\'s data protection laws?', a: 'Yes. Haajri is fully compliant with India\'s Digital Personal Data Protection Act 2023 and UIDAI guidelines for Aadhar handling. Biometric data is stored as mathematical templates, not raw images. All data is encrypted at rest with AES-256 and in transit with TLS 1.3.' },
                { q: 'What\'s the pricing model?', a: 'Haajri is priced as a per-site monthly subscription, with volume discounts for 10+ sites. Hardware is available for outright purchase or on a monthly lease basis included in the subscription. Contact our enterprise sales team for a custom proposal based on your site count and worker volume.' },
                { q: 'Do you support contract workers and seasonal labor?', a: 'Absolutely—this is a core use case. Haajri\'s onboarding is designed for high worker turnover. New workers are enrolled in under 2 minutes via OCR ID scanning and biometric capture. KaramID ensures returning workers are recognized instantly across future projects.' },
              ].map((faq, i) => (
                <div key={i} className="faq-item">
                  <div className="faq-q">{faq.q} <span style={{ color: 'var(--gold)', fontSize: '1.2rem', flexShrink: 0 }}>+</span></div>
                  <div className="faq-a">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default ContactPage;