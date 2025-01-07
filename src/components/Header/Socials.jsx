import { Component } from "react";
import { CgInstagram } from "react-icons/cg";
import { AiFillFacebook } from "react-icons/ai";

class Socials extends Component {
  render() {
    return (
      <div className="socials">
        <a href="https://instagram.com/evhislimited" target="_blank">
          <CgInstagram />
        </a>
        <a href="https://facebook.com/61557472964222" target="_blank">
          <AiFillFacebook />
        </a>
      </div>
    );
  }
}
export default Socials;
