'use client';
import { useEffect, useRef } from 'react';

export default function Portfolio() {
  const pagesRef = useRef([]);
  const coverRightRef = useRef(null);
  const pageLeftRef = useRef(null);

  useEffect(() => {
    // Initial animations
    const pages = Array.from(document.querySelectorAll('.book-page.page-right'));
    let totalPages = pages.length;

    // Opening animation (cover right)
    setTimeout(() => {
      if (coverRightRef.current) coverRightRef.current.classList.add('turn');
    }, 2100);

    setTimeout(() => {
      if (coverRightRef.current) coverRightRef.current.style.zIndex = -1;
    }, 2800);

    // Opening animation (cover left)
    setTimeout(() => {
      if (pageLeftRef.current) pageLeftRef.current.style.zIndex = 20;
    }, 3200);

    // Opening animation (all page right)
    pages.forEach((_, i) => {
      const reverseIdx = totalPages - 1 - i;
      const page = pages[reverseIdx];

      setTimeout(() => {
        if (page) page.classList.remove('turn');
        setTimeout(() => {
          if (page) page.style.zIndex = 20 - reverseIdx;
        }, 500);
      }, (i + 1) * 200 + 2100);
    });
  }, []);

  const handleNextPrevClick = (e, index) => {
    const el = e.currentTarget;
    const pageTurnId = el.getAttribute('data-page');
    const pageTurn = document.getElementById(pageTurnId);

    if (pageTurn.classList.contains('turn')) {
      pageTurn.classList.remove('turn');
      setTimeout(() => {
        pageTurn.style.zIndex = 20 - index;
      }, 500);
    } else {
      pageTurn.classList.add('turn');
      setTimeout(() => {
        pageTurn.style.zIndex = 20 + index;
      }, 500);
    }
  };

  const handleContactMeClick = (e) => {
    e.preventDefault();
    const pages = Array.from(document.querySelectorAll('.book-page.page-right'));
    pages.forEach((page, index) => {
      setTimeout(() => {
        page.classList.add('turn');
        setTimeout(() => {
          page.style.zIndex = 20 + index;
        }, 500);
      }, (index + 1) * 200 + 100);
    });
  };

  const handleBackProfileClick = (e) => {
    e.preventDefault();
    const pages = Array.from(document.querySelectorAll('.book-page.page-right'));

    let delayCounter = 0;
    for (let i = pages.length - 1; i >= 0; i--) {
      const page = pages[i];
      if (page.classList.contains('turn')) {
        setTimeout(() => {
          page.classList.remove('turn');
          setTimeout(() => {
            page.style.zIndex = 20 - i;
          }, 500);
        }, (delayCounter + 1) * 200 + 100);
        delayCounter++;
      }
    }
  };

  return (
    <div className="wrapper">
      <div className="cover cover-left"></div>
      <div className="cover cover-right" ref={coverRightRef}></div>

      <div className="book">
        {/* Profile Page */}
        <div className="book-page page-left" ref={pageLeftRef}>
          <div className="profile-page">
            <img src="/Contents/profile_pic.jpg" alt="Profile Picture" />
            <h1>Adithya Anil</h1>
            <h3>Web developer</h3>
            <div className="social-media">
              <a href="https://www.linkedin.com/in/adithya-anil-b919101b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
                <i className="bx bxl-linkedin"></i>
              </a>
              <a href="https://github.com/unidreamerzz007">
                <i className="bx bxl-github"></i>
              </a>
              <a href="https://x.com/2_dreamerzz">
                <i className="bx bxl-twitter"></i>
              </a>
              <a href="https://www.instagram.com/aadhisivapriyam/">
                <i className="bx bxl-instagram-alt"></i>
              </a>
            </div>
            <p>
              Hi, I'm Adithya Anil, I am a Full-Stack Developer who loves bridging the gap between robust backend logic and pixel-perfect user experiences. Currently working as an Associate Developer at Zarthi, I specialize in building scalable web applications using React, Angular, Next.js, and Node.js.

              I don't just write code—I build solutions that optimize performance. Whether it's shipping full modules independently, crafting modular UI component libraries that cut development time by 25%, or speeding up page loads, I thrive on engineering clean, maintainable, and high-impact software.
            </p>
            <div className="btn-box">
              <a href="/Contents/Adithya_Anil_Resume.pdf" className="btn" download>Download CV</a>
              <a href="#" className="btn contact-me" onClick={handleContactMeClick}>Contact Me</a>
            </div>
          </div>
        </div>

        {/* page 1 & 2 */}
        <div className="book-page page-right turn" id="turn-1">
          {/* page1-work experience */}
          <div className="page-front">
            <h1 className="title">Work Experience</h1>
            <div className="workeduc-box">
              <div className="workeduc-content">
                <span className="year"><i className="bx bxs-calendar"></i>Jan 2025 - Present</span>
                <h3>Associate Developer - Zarthi Private Limited</h3>
                <p>Spearheaded frontend development utilizing React.js, Angular, Node.js, TypeScript, and Tailwind CSS. Shipped 3 complete modules and implemented 50+ reusable UI components, reducing duplicate code by 25%.</p>
              </div>
              <div className="workeduc-content">
                <span className="year"><i className="bx bxs-calendar"></i>Aug 2024 - Jan 2025</span>
                <h3>MERN Stack Intern - Luminar Technolab</h3>
                <p>Completed hands-on training in full-stack web development using the MERN stack. Built and deployed 3 dynamic web applications utilizing 5 backend RESTful APIs engineered from scratch.</p>
              </div>
              <div className="workeduc-content">
                <span className="year"><i className="bx bxs-calendar"></i>Sep 2021 - Nov 2021</span>
                <h3>Intern - IBM</h3>
                <p>Elevated a coffee-ordering chatbot using IBM Watson Assistant and JavaScript, reducing customer wait time by 15%. Integrated the chatbot into a web application, increasing user interaction by 20%.</p>
              </div>
            </div>
            <span className="numberpage">1</span>
            {/* next button */}
            <span className="nextprev-btn" data-page="turn-1" onClick={(e) => handleNextPrevClick(e, 0)}>
              <i className="bx bx-chevron-right"></i>
            </span>
          </div>

          {/* page2-education */}
          <div className="page-back">
            <h1 className="title">Education</h1>
            <div className="workeduc-box">
              <div className="workeduc-content">
                <span className="year"><i className="bx bxs-calendar"></i>2020-2024</span>
                <h3>B.Tech in Computer Science</h3>
                <p>Mar Baselios College of Engineering and Technology, Graduated with a CGPA of 7.2, specializing in
                  software development and full-stack web technologies. Achievements: Served as the IEEE CS Society Chair, leading technical events and fostering innovation.</p>
              </div>
              <div className="workeduc-content">
                <span className="year"><i className="bx bxs-calendar"></i>2018-2020</span>
                <h3>Class XII</h3>
                <p>Kerala State Board, Secured 95.45%, recognized as the Department Topper, with a focus on mathematics and computer science.</p>
              </div>
              <div className="workeduc-content">
                <span className="year"><i className="bx bxs-calendar"></i>2018</span>
                <h3>Class X</h3>
                <p>Kerala State Board, Achieved 95%, showcasing consistent academic performance. Demonstrated early aptitude in problem-solving and analytical thinking.</p>
              </div>
            </div>
            <span className="numberpage">2</span>
            {/* prev button */}
            <span className="nextprev-btn back" data-page="turn-1" onClick={(e) => handleNextPrevClick(e, 0)}>
              <i className="bx bx-chevron-left"></i>
            </span>
          </div>
        </div>

        {/* page 3 & 4 */}
        <div className="book-page page-right turn" id="turn-2">
          {/* page3:my services */}
          <div className="page-front">
            <h1 className="title">My Services</h1>
            <div className="services-box">
              <div className="services-content">
                <i className="bx bx-code"></i>
                <h3>Web Development</h3>
                <p>Building complete web solutions, combining responsive front-end designs with efficient back-end systems</p>
                <a href="#" className="btn">Read More</a>
              </div>
              <div className="services-content">
                <i className="bx bx-paint"></i>
                <h3>Front-End</h3>
                <p>Designing interactive and visually appealing user interfaces using HTML, CSS, JavaScript, and React.</p>
                <a href="#" className="btn">Read More</a>
              </div>
              <div className="services-content">
                <i className="bx bx-bar-chart-alt"></i>
                <h3>Back-End</h3>
                <p>Creating and managing APIs, and handling databases.</p>
                <a href="#" className="btn">Read More</a>
              </div>
              <div className="services-content">
                <i className="bx bx-search-alt-2"></i>
                <h3>Web-Optimization</h3>
                <p>Ensuring fast loading speeds and smooth user experiences.</p>
                <a href="#" className="btn">Read More</a>
              </div>
            </div>
            <span className="numberpage">3</span>
            {/* next button */}
            <span className="nextprev-btn" data-page="turn-2" onClick={(e) => handleNextPrevClick(e, 1)}>
              <i className="bx bx-chevron-right"></i>
            </span>
          </div>

          {/* page4:skills */}
          <div className="page-back">
            <h1 className="title">My Skills</h1>
            <div className="skills-box">
              <div className="skills-content">
                <h3>Front-End</h3>
                <div className="content">
                  <span> <i className="bx bxl-html5"></i> HTML</span>
                  <span> <i className="bx bxl-css3"></i> CSS</span>
                  <span> <i className="bx bxl-javascript"></i> jS</span>
                  <span> <i className="bx bxl-react"></i> React</span>
                  <span><i className="bx bxl-angular"></i>Angular</span>
                  <span> <i className="bx bxl-bootstrap"></i> Bootstrap</span>
                  <span><i className="bx bxl-tailwind-css"></i> Tailwind</span>
                </div>
              </div>
              <div className="skills-content">
                <h3>Back-End</h3>
                <div className="content">
                  <span> <i className="bx bxl-python"></i> Python</span>
                  <span><i className="bx bxl-nodejs"></i> Node</span>
                  <span><i className="bx bxl-mongodb"></i> MongoDB</span>
                  <span><i className="bx bxl-java"></i> Java</span>
                </div>
              </div>
              <div className="skills-content">
                <h3>UI/UX Design</h3>
                <div className="content">
                  <span><i className="bx bxl-figma"></i> Figma</span>
                </div>
              </div>
            </div>
            <span className="numberpage">4</span>
            {/* prev button */}
            <span className="nextprev-btn back" data-page="turn-2" onClick={(e) => handleNextPrevClick(e, 1)}>
              <i className="bx bx-chevron-left"></i>
            </span>
          </div>
        </div>

        {/* page 5 & 6 */}
        <div className="book-page page-right turn" id="turn-3">
          {/* page5: Parallax Webpage */}
          <div className="page-front">
            <h1 className="title">Projects</h1>
            <div className="portfolio-box">
              <div className="img-box">
                <img src="/Contents/latest_project.jpg" alt="" />
              </div>
              <div className="info-box">
                <div className="info-title">
                  <h3>Parallax Webpage</h3>
                  <a href="https://67435391969e40cf582ea38f--parallax007.netlify.app/">Live Preview <i className="bx bx-link-external"></i> </a>
                </div>
                <p><b>Tech Used:<em>HTML5,CSS,BootStrap,JS</em></b></p>
                <p>A visually engaging parallax webpage. It features smooth scrolling animations, layered backgrounds moving at different speeds, and a responsive layout for an immersive user experience.</p>
              </div>
              <div className="btn-box">
                <a href="#" className="btn">Source Code</a>
                <a href="#" className="btn">More Projects</a>
              </div>
            </div>
            <span className="numberpage">5</span>
            {/* next button */}
            <span className="nextprev-btn" data-page="turn-3" onClick={(e) => handleNextPrevClick(e, 2)}>
              <i className="bx bx-chevron-right"></i>
            </span>
          </div>

          {/* page6: Lead Management Platform */}
          <div className="page-back">
            <h1 className="title">Projects</h1>
            <div className="portfolio-box">
              <div className="img-box">
                <img src="/Contents/latest_project.jpg" alt="" />
              </div>
              <div className="info-box">
                <div className="info-title">
                  <h3>Lead Management Platform</h3>
                  <a href="#">Live Preview <i className="bx bx-link-external"></i> </a>
                </div>
                <p><b>Tech Used:<em>React, UI Components</em></b></p>
                <p>Delivered 3 complete modules independently. Implemented 50+ reusable UI components, improving code scalability and reducing development time. Ensured adherence to component-driven architecture.</p>
              </div>
              <div className="btn-box">
                <a href="#" className="btn">Source Code</a>
                <a href="#" className="btn">More Projects</a>
              </div>
            </div>
            <span className="numberpage">6</span>
            {/* prev button */}
            <span className="nextprev-btn back" data-page="turn-3" onClick={(e) => handleNextPrevClick(e, 2)}>
              <i className="bx bx-chevron-left"></i>
            </span>
          </div>
        </div>

        {/* page 7 & 8 */}
        <div className="book-page page-right turn" id="turn-4">
          {/* page7: Zarthi Marketing Website */}
          <div className="page-front">
            <h1 className="title">Projects</h1>
            <div className="portfolio-box">
              <div className="img-box">
                <img src="/Contents/latest_project.jpg" alt="" />
              </div>
              <div className="info-box">
                <div className="info-title">
                  <h3>Zarthi Marketing Website</h3>
                  <a href="#">Live Preview <i className="bx bx-link-external"></i> </a>
                </div>
                <p><b>Tech Used:<em>Next.js, APIs</em></b></p>
                <p>Expanded and maintained a high-performance, responsive company website using Next.js. Optimized website performance, integrated key APIs, boosting Search Engine Readiness by 20%.</p>
              </div>
              <div className="btn-box">
                <a href="#" className="btn">Source Code</a>
                <a href="#" className="btn">More Projects</a>
              </div>
            </div>
            <span className="numberpage">7</span>
            {/* next button */}
            <span className="nextprev-btn" data-page="turn-4" onClick={(e) => handleNextPrevClick(e, 3)}>
              <i className="bx bx-chevron-right"></i>
            </span>
          </div>

          {/* page8: Lets Trip Project */}
          <div className="page-back">
            <h1 className="title">Projects</h1>
            <div className="portfolio-box">
              <div className="img-box">
                <img src="/Contents/latest_project.jpg" alt="" />
              </div>
              <div className="info-box">
                <div className="info-title">
                  <h3>Lets Trip Project</h3>
                  <a href="#">Live Preview <i className="bx bx-link-external"></i> </a>
                </div>
                <p><b>Tech Used:<em>React, TypeScript</em></b></p>
                <p>Refined a user onboarding module utilizing React and TypeScript, reducing setup time by 20%. Integrated 5+ third-party libraries. Enhanced user experience via optimized flows and robust validations.</p>
              </div>
              <div className="btn-box">
                <a href="#" className="btn">Source Code</a>
                <a href="#" className="btn">More Projects</a>
              </div>
            </div>
            <span className="numberpage">8</span>
            {/* prev button */}
            <span className="nextprev-btn back" data-page="turn-4" onClick={(e) => handleNextPrevClick(e, 3)}>
              <i className="bx bx-chevron-left"></i>
            </span>
          </div>
        </div>

        {/* page 9 & 10 */}
        <div className="book-page page-right turn" id="turn-5">
          {/* page9: Internal Test Suite Framework */}
          <div className="page-front">
            <h1 className="title">Projects</h1>
            <div className="portfolio-box">
              <div className="img-box">
                <img src="/Contents/latest_project.jpg" alt="" />
              </div>
              <div className="info-box">
                <div className="info-title">
                  <h3>Internal Test Suite Framework</h3>
                  <a href="#">Live Preview <i className="bx bx-link-external"></i> </a>
                </div>
                <p><b>Tech Used:<em>Angular, Node.js, MongoDB</em></b></p>
                <p>Built a complete test suite management system for internal company use. Developed frontend in Angular and backend APIs using Node.js and MongoDB. Designed structured schemas for storing test case data.</p>
              </div>
              <div className="btn-box">
                <a href="#" className="btn">Source Code</a>
                <a href="#" className="btn">More Projects</a>
              </div>
            </div>
            <span className="numberpage">9</span>
            {/* next button */}
            <span className="nextprev-btn" data-page="turn-5" onClick={(e) => handleNextPrevClick(e, 4)}>
              <i className="bx bx-chevron-right"></i>
            </span>
          </div>
          {/* page10: Contact Me */}
          <div className="page-back">
            <h1 className="title">Contact Me!</h1>
            <div className="contact-box">
              <form action="#">
                <input type="text" className="field" placeholder="Full Name" required />
                <input type="email" className="field" placeholder="Email Address" required />
                <textarea name="" id="" cols="30" rows="10" className="field" placeholder="Your Message" required></textarea>
                <input type="submit" className="btn" value="send message" />
              </form>
            </div>
            <span className="numberpage">10</span>
            {/* prev button */}
            <span className="nextprev-btn back" data-page="turn-5" onClick={(e) => handleNextPrevClick(e, 4)}>
              <i className="bx bx-chevron-left"></i>
            </span>

            <a href="#" className="back-profile" onClick={handleBackProfileClick}>
              <p>Profile</p>
              <i className="bx bxs-user"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
