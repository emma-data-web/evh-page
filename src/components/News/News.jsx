import { Component } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/swiper-bundle.min.css'; // This will import all the necessary Swiper styles

import {  Pagination } from "swiper";

import HotNews from './News__Hot';
import LatestNews from './News__Latest';
import './style.css';

class News extends Component {
  constructor() {
    super();
    this.hotNews = [
      {
        title: 'Our Vision',
        text:
          'Our vision is to be the leading tech company in e-commerce innovation, renowned for our groundbreaking solutions, exceptional user experiences, and unwavering commitment to excellence. We envision a future where our products empower businesses to thrive, connect people across the globe, and make a lasting impact on the world.',
      },
    ];

    this.mission = [
      {
        title: 'Our Mission',
        text:
          'Our mission is to design, develop, and deliver cutting-edge software solutions that transform the e-commerce landscape; Delivering exceptional value to our clients, partners, and stakeholders.',
      },
    ];

  }

  render() {
    return (
      <section id="news" className="container news__container">
      <Swiper className="news__hot" pagination={true} modules={[Pagination]}>
        {this.hotNews.map((feed, index) => (
        <SwiperSlide key={index}>
          <HotNews
          title={feed.title}
          text={feed.text}
          role={feed.role}
          />
        </SwiperSlide>
        ))}
      </Swiper>

      <Swiper className="news__hot" pagination={true} modules={[Pagination]}>
        {this.mission.map((feed, index) => (
        <SwiperSlide key={index}>
          <HotNews
          title={feed.title}
          text={feed.text}
          role={feed.role}
          />
        </SwiperSlide>
        ))}
      </Swiper>
      
      </section>
    );
  }
}

export default News;
