import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import Home from '../components/Home/Home'
import Hr from '../components/Hr/Hr'
import Products from '../components/Products/Products'
import AwardsSection from '../components/Awards/AwardsSection'
import HaajriFeatures from '../components/Haajrifeatures/Haajrifeatures'
import BookADemo from '../components/Bookademo/Bookademo'
import ReviewsSlider from '../components/Reviewsslider/Reviewsslider'
import Footer from '../components/Footer/Footer'

const Landing = () => {
  return (
    <>
    {/* <Navbar /> */}
    <div>
      <Home />
      <Hr />
      <Products />
      <AwardsSection />
      <HaajriFeatures />
      <BookADemo />
      <ReviewsSlider />
      {/* <Footer /> */}

    </div>
    </>
  )
}

export default Landing