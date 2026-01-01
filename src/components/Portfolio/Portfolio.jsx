import  { Component } from "react";
import Work from "./Work_box";
import "./style.css";
class Portfolio extends Component {
  constructor() {
    super();
    this.works = [
      {
        img:
          "/Emmanuel.jpeg",
        title: "Nwankwo Emmanuel Ota",
        text:
          "Managing Director"
      },
      {
        img:
          "/Sampson.jpeg",
        title: "Okolie Samson",
        text:
          "Director, Human Resources"
      },
      {
        img: "/Hadassah.jpg",
        title: "Oka Hadassa",
        text:
          "Director, Marketing Department"
      },
      {
        img:
          "/Ijeoma.jpg",
        title: "Agu Ijeoma",
        text:
          "Director, Public Relations"
      },
      {
        img:
          "/Praise.jpeg",
        title: "Kalu Praise",
        text:
          "Director, Welfare Management"
      },
      {
        img:
          "/Lawrence.jpg",
        title: "Lawrence Success",
        text:
          "Director, Operational and International Relations"
      }
    ];
  }
  render() {
    return (
      <section className="container container__portfolio" id="team">
        <div className="portfolio__header">
          <h1>Meet the Team</h1>
          {/* <button className="btn btn-primary">Team Members</button> */}
        </div>
        {this.works.map((work, index) => {
          if (index == 1) {
            return (
              <>
                {/* <div className="portfolio__header">
                  <h1>Meet the Team</h1>
                  <button className="btn btn-primary">Team Members</button>
                </div> */}
                <Work img={work.img} title={work.title} text={work.text} />
              </>
            );
          }
          return <Work img={work.img} title={work.title} text={work.text} />;
        })}
      </section>
    );
  }
}
export default Portfolio;
