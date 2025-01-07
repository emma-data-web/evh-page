import  { Component } from "react";
import { CgInstagram } from "react-icons/cg";
import { AiFillFacebook } from "react-icons/ai";
import "./style.css";
class Footer extends Component {
  render() {
    return (
      <footer id="contact" className="container footer__container">
        <div className="about">
          {/* <h3>LOGO</h3> */}
          <img src="/logo.jpg" alt="" className="company_logo"/>
          <p className="text">
            At Evhis Limited, We connect possiblities One byte at a time.
          </p>
          <ul className="footer__socials">
            <li>
              <a href="https://facebook.com/61557472964222" target="_blank">
                <AiFillFacebook />
              </a>
            </li>
            <li>
              <a href="https://instagram.com/evhislimited" target="_blank">
                <CgInstagram />
              </a>
            </li>
          </ul>
        </div>
        <div className="services">
          <h3>Services</h3>
          <ul>
            <li>
              <a href="#" className="text">
                E-Commerce
              </a>
            </li>
            <li>
              <a href="#" className="text">
                IT Consultant
              </a>
            </li>
            <li>
              <a href="#" className="text">
                Website Development
              </a>
            </li>
            <li>
              <a href="#" className="text">
                Mobile Development
              </a>
            </li>
          </ul>
        </div>
        <div className="contact">
          <h3>Contact</h3>
          <ul>
            <li>
              <address className="text">
                Office: Red Roof Building, Umudike, Umuahia, Abia State, Nigeria.
              </address>
            </li>
            <li>
              <a href="tel:+212698584458" className="text">
                Tel : +2349048827882
              </a>
            </li>
            <li>
              <a href="mailto:evhislimited6@gmail.com" className="text">
                Email: evhislimited6@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </footer>
    );
  }
}

export default Footer;
