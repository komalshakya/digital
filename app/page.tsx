
export default function Home()
{
  return(
    <>
    <div className="navbar">
    <div className="nav-Link">
      <a>About</a>
      <a>What do me</a>
      <a>Our Result</a>
      <a>Insight</a>
    </div>
  <button className="btn">Contact Us</button>
    </div>
    <div className="hero">
      <div className="hero-left">
        <h1>Technology Builtfor the Way People Actualy Work</h1>
        <p>We bridge the gap between complex enginering and human intuition to build tech that users actually enjoy using</p>
        <button className="btn-yellow">View Our Protfolio</button>

      </div>
    </div>
  <div className="hero-right">
    <img src="benner.jpg"alt="team"/>
  </div>
<div className="bottom-menu">
  <span>App Design</span>
  <span>Wireframe</span>
  <span>Website</span>
  <span>Dashboard</span>
</div>
    </>
  );
}
