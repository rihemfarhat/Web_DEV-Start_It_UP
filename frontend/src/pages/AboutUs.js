import "../styles/AboutUs.css";
import AboutUsImage from '../assets/images/about-us-1805547-1537820.webp'; 


export default function App() {
  function fok() {
    var j = document.getElementById("arr");
    j.style.backgroundImage =
      "url(https://cdn.iconscout.com/icon/premium/png-64-thumb/chevron-arrow-3883460-3231250.png)";
  }

  function kof() {
    var j = document.getElementById("arr");
    j.style.backgroundImage =
      "url(https://cdn.iconscout.com/icon/free/png-64/right-arrow-1438234-1216195.png)";
  }

  function gok() {
    let j = document.getElementById("brr");
    j.style.backgroundImage =
      "url(https://cdn.iconscout.com/icon/premium/png-64-thumb/chevron-arrow-3883460-3231250.png)";
  }

  function kog() {
    let j = document.getElementById("brr");
    j.style.backgroundImage =
      "url(https://cdn.iconscout.com/icon/free/png-64/right-arrow-1438234-1216195.png)";
  }

  function hok() {
    let j = document.getElementById("crr");
    j.style.backgroundImage =
      "url(https://cdn.iconscout.com/icon/premium/png-64-thumb/chevron-arrow-3883460-3231250.png)";
  }

  function koh() {
    let j = document.getElementById("crr");
    j.style.backgroundImage =
      "url(https://cdn.iconscout.com/icon/free/png-64/right-arrow-1438234-1216195.png)";
  }



  window.addEventListener("scroll", () => {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
      var wnd = window.innerHeight;
      var rtop = reveals[i].getBoundingClientRect().top;
      var rpoint = 100;

      if (rtop < wnd - rpoint) {
        reveals[i].classList.add("active");
      } else {
        reveals[i].classList.remove("active");
      }
    }
  });
  return (
    <div classNameName="App">
      
      <header id="head">
      <div id="front">
          <h1 style={{ textAlign: "center" }}>Welcome,To Tunisian Startups</h1>
          <img src={AboutUsImage} ></img>

          <p>
            Our mission is to help Tunisian startups overcome barriers by providing the tools and support needed to build websites, reach global audiences, and grow their businesses. Whether you're starting out or scaling up, we're here to help you succeed.
          </p>
        </div>
    
      </header>
      <main>
        

        <div id="first" className="reveal">
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/growing-business-by-digital-marketing-4217800-3501667.png"
            alt=""
          />
          <div>
            <h1>We Offer Career Opportunities in Tunisia's Startup Ecosystem</h1>
            <p>
            Our platform is designed to connect engineers with innovative Tunisian startups. We provide a comprehensive database of startups across various sectors, offering engineers the chance to explore job opportunities and events. Whether you're looking for your next role or interested in staying updated on industry events, we're here to help you grow your career.

            </p>
            <h2>Job Listings (90%)</h2>
            <div className="comm">
              <div id="comm1"></div>
            </div>
            <h2>Startup Events (85%)</h2>
            <div className="comm">
              <div id="comm2"></div>
            </div>
            <h2>Networking Opportunities (70%)</h2>
            <div className="comm">
              <div id="comm3"></div>
            </div>
          </div>
        </div>

        <div id="fourth" className="reveal">
          <h2 style={{ color: "white" }}>STARTUP DOMAINS & OPPORTUNITIES</h2>
          <h1 style={{ color: "white" }}>
          Discover Key Domains in Tunisian Startups for Engineers
          </h1>
          <div id="fourth_cards">
            <div>
              <img
                src="https://cdn.iconscout.com/icon/premium/png-64-thumb/data-analysis-27-681042.png"
                alt=" "
              />
              <p>DATA ANALYTICS</p>
            </div>
            <div>
              <img
                src="https://cdn.iconscout.com/icon/premium/png-64-thumb/ui-ux-designer-2755964-2289563.png"
                alt=" "
              />
              <p>UI/UX DESIGN</p>
            </div>
            <div>
              <img
                src="https://cdn.iconscout.com/icon/premium/png-64-thumb/web-development-3-478143.png"
                alt=" "
              />
              <p>WEB DEVELOPEMENT</p>
            </div>
            <div>
              <img
                src="https://cdn.iconscout.com/icon/premium/png-64-thumb/qa-testing-3919162-3246433.png"
                alt=" "
              />
              <p>Q&A TESTING</p>
            </div>
            <div>
              <img
                src="https://cdn.iconscout.com/icon/premium/png-64-thumb/team-135-386667.png"
                alt=" "
              />
              <p>DEDICATED TEAM</p>
            </div>
          </div>
        </div>

        <div id="second" className="reveal">
          <div className="container">
            <div>
              <h1>WE PROVIDE</h1>
              <h2>Remote Opportunities for Engineers</h2>
              <p>
              A diverse range of opportunities from top Tunisian startups available for engineers. Solve your job search challenges by exploring the best-fitting remote roles or entire teams you can join. We help you find the perfect fit, with everything managed by our platform!

              </p>
            </div>
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/men-and-woman-characters-work-together-on-project-presentation-2706075-2259871.png"
              alt=""
            />
          </div>
          <div className="container">
            <div>
              <h1>WE HAVE</h1>
              <h2>Strong Ties with Tunisian Startups</h2>
              <p>
              Our network includes a growing number of Tunisian startups and innovation hubs. These partnerships ensure that engineers have access to the best local job opportunities, and many of our users are repeat customers or have come through referrals.

              </p>
            </div>
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/business-partnership-2975816-2476892.png"
              style={{ marginTop: "50px" }}
              alt=""
            />
          </div>
          <div className="container">
            <div>
              <h1>OUR GOAL</h1>
              <h2>Empowering Engineers with Accessible Opportunities</h2>
              <p>
              Our platform bridges the gap between engineers and Tunisian startups. We aim to provide engineers with high-quality job opportunities in startups across various industries, without the barriers of traditional job search methods.

              </p>
            </div>
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/business-goal-4352585-3618767.png"
              style={{ marginTop: "80px" }}
              alt=""
            />
          </div>
          <div className="container">
            <div>
              <h1>OUR STRENGTHS</h1>
              <h2>Connecting Engineers with the Right Startups</h2>
              <p>
              We use the latest technology to connect engineers with startups efficiently. With our platform, engineers can access a wide array of jobs, all managed remotely. We rely on cutting-edge tools and resources to ensure seamless communication, regardless of location or time zone.

              </p>
            </div>
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/teamwork-3560853-2989144.png"
              alt=""
            />
          </div>
        </div>

        <div id="third" className="reveal">
          <h3 style={{ textAlign: "center" }}>OUR PROCESS</h3>
          <h1 style={{ textAlign: "center" }}>
          Empowering Engineers with Opportunities in Tunisian Startups
          </h1>
          <div id="third_cards">
            <div>
              <h2>End to End Support for Engineers</h2>
              <p>
              From discovering job opportunities to securing positions in leading Tunisian startups, we guide engineers every step of the way. Our platform ensures seamless access to a wide range of career options, providing everything you need to succeed.

              </p>
            </div>
            <div>
              <h2>Stay Ahead with Future-Ready Opportunities</h2>
              <p>
              We offer engineers access to cutting-edge job opportunities in startups that are at the forefront of innovation. Stay ahead of the curve with positions in companies that are shaping the future of industries like tech, AI, and more.

              </p>
            </div>
            <div>
              <h2>Securing Successful Career Paths for Engineers</h2>
              <p>
              Our platform connects you with startups that are committed to your professional growth. With our streamlined process, you can be confident that every job opportunity is a step toward long-term success and career advancement.

              </p>
            </div>
          </div>
        </div>

      </main>
     
    </div>
  );
}
