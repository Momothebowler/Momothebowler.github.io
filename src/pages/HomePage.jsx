// src/components/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import "./homepage.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";

function HomePage() {
  useDocumentTitle("Home - My App");
  return (
    <div>
      <center>
        <h2>Morgan Schalizki</h2>
        <div class="stocks">
          <p>
            I'm a developer who is passionate about stocks, math, and
            automation. My priority is always to get the product working cheaply
            and efficiently. I enjoy working on doing the tedium and making
            everything work perfectly for both end-user, developer, and
            managers. I'm always open to feed-back and trying to have a quick
            turn-around time on even small changes or adjustments.
          </p>
          <img src="src/assets/images/stock_placeholder.jpg" width="75%"></img>
        </div>
        <div class="stocks">
          <img src="src/assets/images/stock_placeholder.jpg" width="75%"></img>
          <p>
            I have an educational background in mathematics and physics; I spent
            most of my time learning about optimization and algorithms. As such
            I have learned about machine learning and believe in the use of Ai
            as a tool for learning and support. I currently have work experience
            on developing algo-traders, analyzing finacial instruments (stocks,
            bonds, insurances, etc), and some game development. On the hobby
            side I have worked on chat bots, web-scrapers, video games, and some
            programs for mathematics research and optimization.
          </p>
        </div>
        <div id="bottom" class="listed">
          {/* For resume + cv*/}
          <ul>
            <li>Tarigas</li>
            <li>Machine Learning</li>
            <li>Stochastics</li>
            <li>Data Structures</li>
            <li>Both published papers</li>
          </ul>
        </div>
        <div id="contact">
          <a href="https://twitter.com/momothebowler">
            <FontAwesomeIcon icon={faXTwitter} size="2x" color="#000000" />
          </a>
          <a href="https://www.linkedin.com/in/morgan-schalizki/">
            <FontAwesomeIcon icon={faLinkedin} size="2x" color="#000000" />
          </a>
          <a href="https://github.com/Momothebowler">
            <FontAwesomeIcon icon={faGithub} size="2x" color="#000000" />
          </a>
        </div>
        {/* <Link to="/about">Go to the About Page</Link>*/}
      </center>
    </div>
  );
}

export default HomePage;
