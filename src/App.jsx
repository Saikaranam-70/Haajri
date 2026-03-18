import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import CompanySlider from './components/CompanySlider/CompanySlider'
import ProblemsSection from './components/ProblemsSection/ProblemsSection'
import Testimonials from './components/Testimonials/Testimonials'
import Solutions from './components/Solutions/Solutions'
import Usps from './components/Usps/Usps'
import Demo from './components/Demo/Demo'
import Industries from './components/Industries/Industries'
import Products from './components/Products/Products'
import Hr from './components/Hr/Hr'
import AwardsSection from './components/Awards/AwardsSection'
import HaajriFeatures from './components/Haajrifeatures/Haajrifeatures'
import BookADemo from './components/Bookademo/Bookademo'
import ReviewsSlider from './components/Reviewsslider/Reviewsslider'
import Footer from './components/Footer/Footer'


const App = () => {
  return (
    <>
    <Navbar />
    <div>
      <Home />
      <Hr />
      <Products />
      <AwardsSection />
      <HaajriFeatures />
      <BookADemo />
      <ReviewsSlider />
      <Footer />
      {/* <ProblemsSection />
      <Testimonials />
      <Solutions />
      <Usps />
      <Demo />
      <Industries /> */}
    </div>
    </>
  )
}

export default App