import { Component } from "react";
import { AiFillMail } from "react-icons/ai";
import { AiFillPhone } from "react-icons/ai";
class Contact extends Component {
  render() {
    return (
      <div className="contact">
        <a href="mailto:evhislimited6@gmail.com">
          <AiFillMail />
          <span>evhislimited6@gmail.com</span>
        </a>

        <a href="tel:+2349048827882">
          <AiFillPhone />
          <span>+2349048827882</span>
        </a>
      </div>
    );
  }
}

export default Contact;
