import { Component } from "react";
import { BsBrowserEdge } from "react-icons/bs";
import { BsLaptop } from "react-icons/bs";
import { MdSell } from "react-icons/md";
import { FaMobile } from "react-icons/fa6";

class ServicesComp extends Component {
  render() {
    return (
      <div className="services__servicesComp">
        <div>
          <h1>Our Servcices For Technology You Need</h1>
          {/* <button className="btn btn-load">Load More</button> */}
        </div>
        <div>
          <div>
            <div className="icon">
            <MdSell />
            </div>
            <h4>E-Commerce</h4>
            <p>Platforms that buy and sell goods online</p>
          </div>
          <div>
            <div className="icon">
              <BsLaptop />
            </div>
            <h4>IT Consultant</h4>
            <p>Providing business with expert advice on leveraging technology.</p>
          </div>
          <div>
            <div className="icon">
              <BsBrowserEdge />
            </div>
            <h4>Website Development</h4>
            <p>Building and maintaining websites.</p>
          </div>
          <div>
            <div className="icon">
              <FaMobile />
            </div>
            <h4>Mobile Development</h4>
            <p>Building and maintaing mobile applications.</p>
          </div>
        </div>
      </div>
    );
  }
}

export default ServicesComp;
