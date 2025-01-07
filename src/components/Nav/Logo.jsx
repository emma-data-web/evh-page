import { Component } from "react";
import CompanyLogo from '/logo.jpg'

class Logo extends Component {
  render() {
    return (
      <div className="logo_container">
        <img src={CompanyLogo} alt="Logo" className="company_logo"/>
        
      </div>
    );
  }
}
export default Logo;
