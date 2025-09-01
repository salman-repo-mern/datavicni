
import './index.css'; 

const Home = () => {
  return (
    <section id="home" >
    <div className="content-area">
      <h1>Welcome to Our Platform</h1>
      <div className="content-grid">
        <div className="grid-item">
          <h3>Service One</h3>
          <p>Description for the first service.</p>
          <button className="cta-button">Learn More</button>
        </div>
        <div className="grid-item">
          <h3>Service Two</h3>
          <p>Details about the second amazing service.</p>
          <button className="cta-button">Learn More</button>
        </div>
        <div className="grid-item">
          <h3>Service Three</h3>
          <p>Information on our third flagship service.</p>
          <button className="cta-button">Learn More</button>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Home;