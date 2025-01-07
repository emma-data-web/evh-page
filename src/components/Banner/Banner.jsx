import { Component } from "react";
import "./style.css";
class Banner extends Component {
  render() {
    return (
      <section id="banner" className="banner__container">
        <div className="container">
          <h1>
            Let&apos;s Boost Your Business
            <br /> With The Latest Technology
          </h1>
          <a href="mailto:evhislimited6@gmail.com"><button className="btn btn-get">Get In Touch</button></a>
        </div>
      </section>
    );
  }
}
export default Banner;
