import React, { Component } from "react";
import Testimony from "./Testimony";
import "./style.css";
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/swiper-bundle.min.css';

class Testimonials extends Component {
  constructor() {
    super();
    this.state = {
      slidesPerView: 2.5
    };
    this.fitSlidesPerView = this.fitSlidesPerView.bind(this);
  }

  fitSlidesPerView() {
    if (window.innerWidth <= 1024 && !(window.innerWidth <= 600)) {
      this.setState({ slidesPerView: 1.3 });
    } else if (window.innerWidth <= 600) {
      this.setState({ slidesPerView: 1 });
    } else {
      this.setState({ slidesPerView: 2.5 });
    }
  }

  componentDidMount() {
    this.fitSlidesPerView();
  }

  render() {
    window.addEventListener("resize", this.fitSlidesPerView);

    return (
      <section id="testimony" className="container bg-amber-600 p-8">
        <h1 className="text-white text-3xl mb-4">About Us</h1>
        <p className="text-white text-lg text-justify leading-relaxed tracking-wider">
          At Evihs Limited, we're passionate about harnessing the power of technology to transform the way businesses operate and people live. As a cutting-edge software development company, we specialize in crafting innovative solutions that meet the evolving needs of our clients. Our current focus is on building a revolutionary e-commerce product that sets a new standard for the industry. With a team of expert developers, designers, and technologists, we're driven to deliver exceptional results that exceed expectations.
        </p>
      </section>
    );
  }
}

export default Testimonials;
