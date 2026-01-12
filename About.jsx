import aboutImg from "../img/menu.avif";

const About = () => {
  return (
    <div className="about">
      <div className="about-hero">
        <h2>About Foodie's Hub</h2>
        <p>
          Welcome to <strong>Foodie's Hub</strong>your destination for fresh, hot, and tasty meals delivered fast! 🍔🍕🥗
        </p>
      </div>

      <div className="about-section">
        <img src={aboutImg} alt="Delicious food" />
        <div className="about-text">
          <h3>Our Mission</h3>
          <p>
            To bring joy to every bite by serving high-quality, delicious food made from fresh ingredients. We believe that everyone deserves tasty food, delivered fast and at an affordable price.
          </p>
          <h3>Why Choose Us?</h3>
          <ul>
            <li>✅ Fresh ingredients sourced daily</li>
            <li>✅ Wide variety of dishes pizzas, burgers, pasta, and more</li>
            <li>✅ Fast delivery & excellent customer service</li>
            <li>✅ Affordable prices for everyone</li>
            <li>✅ Easy online ordering & seamless checkout</li>
          </ul>
          <h3>Our Promise</h3>
          <p>
            Every meal is prepared with love and care. Our chefs ensure that each dish reaches you hot, fresh, and ready to enjoy. Join our food community and savor flavors that delight your taste buds! 😋
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
