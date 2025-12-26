import profile from "../assets/profile.png";
import doodles from "../assets/doodles.png";
import quote from "../assets/quote-up.png";
import stars from "../assets/stars.png";
import circle from "../assets/Ellipse.png"
const Home = () => {
  return (
    <section className="hero">
      {/* LEFT QUOTE */}
      <div className="quote-content">
        <p className="quote">
          <img src={quote} alt="quote" />
          Jenny’s Exceptional product design ensure our website’s success.
          Highly Recommended
        </p>
      </div>

      {/* CENTER CONTENT */}
      <div className="hero-content">
        <h1 className="hero-title">
          I'm <span>Jenny</span>, <br /> Product Designer
        </h1>

        <div className="image-wrapper">
          <img src={profile} alt="profile" className="main-img" />
          <img src={doodles} alt="doodles" className="doodles" />
          <img src={circle} alt="circle" className="circle" />
          
        </div>
      </div>

      {/* RIGHT EXPERIENCE */}
      <div className="experience">
        <img src={stars} alt="stars" />
        <p>
          <b>10 Years</b>
          <br />
          Experience
        </p>
      </div>
    </section>
  );
};

export default Home;
