import item1 from "../img/item1.avif";

const Home = () => {
  return (
    <div className="hero" style={{ backgroundImage: `url(${item1})` }}>
      <h1>Delicious Food Delivered Fast 🚀</h1>
      <p>Fresh | Hot | Tasty</p>
    </div>
  );
};

export default Home;
