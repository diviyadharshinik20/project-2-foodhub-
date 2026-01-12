import item1 from "../img/item1.avif";
import item2  from "../img/item2.jpeg";
import item3 from "../img/item3.jpg";
import item7  from "../img/item7.jpeg";
import c1 from "../img/c1.jpg";
import c2 from "../img/c2.jpg";
import c3 from "../img/c3.jpg";
import c4 from "../img/c4.jpg";
import c5 from "../img/c5.jpg";
import c6 from "../img/c6.webp";
import coff2 from "../img/coff2.webp";
import coff3 from "../img/coff3.webp";
import coff4 from "../img/coff4.webp";
import coff5 from "../img/coff5.jpg";
import coff6 from "../img/coff6.jpg";
import coffee1 from "../img/coffee1.avif";
import k1 from "../img/k1.webp";
import k2 from "../img/k2.jpg";
import k3 from "../img/k3.jpg";
import k4 from "../img/k4.jpg";
import k5 from "../img/k5.jpg";
import k6 from "../img/k6.webp";
import k7 from "../img/k7.jpg";
import m1 from "../img/m1.jpg";
import m2 from "../img/m2.jpg";
import m3 from "../img/m3.avif";
import m4 from "../img/m4.jpg";
import m5 from "../img/m5.jpg";
import  m6 from "../img/m6.jpg";
import m7 from "../img/m7.webp";
import p1 from "../img/p1.webp";
import p2 from "../img/p2.jpg";
import p3 from "../img/p3.jpg";
import p4 from "../img/p4.jpg";
import p5 from "../img/p5.avif";
import p6 from "../img/p6.jpg";
import { useNavigate } from "react-router-dom";




// CATEGORY ORDER 
const categoryOrder = ["coffee", "momos", "pizza", "sandwich", "pancake"];

// CATEGORY EMOJI
const categoryEmoji = {
  coffee: "☕",
  momos: "🥟",
  pizza: "🍕",
  sandwich: "🥪",
  pancake: "🥞",
};

const Menu = ({ cart, setCart }) => {

  const menuitems = {
    coffee: [
      { id: 1, name: "cappuccino", price: 199, img: coffee1 },
      { id: 2, name: "choco coffee", price: 289, img: coff2 },
      { id: 3, name: "kitkat coffee", price: 309, img: coff3 },
      { id: 4, name: "cool coffee", price: 226, img: coff4 },
      { id: 5, name: "black coffee", price: 189, img: coff5 },
      { id: 6, name: "caramel coffee", price: 239, img: coff6 },
      { id: 7, name: "instant coffee", price: 119, img: coff4 },
      { id: 8, name: "regular coffee", price: 239, img: item3 },
    ],

    momos: [
      { id: 9, name: "veg momos", price: 199, img: m1 },
      { id: 10, name: "chicken momos", price: 299, img: m2 },
      { id: 11, name: "steamed momos", price: 139, img: m3 },
      { id: 12, name: "kurkure momos", price: 349, img: m4 },
      { id: 13, name: "panner momos", price: 267, img: m5 },
      { id: 14, name: "fried momos", price: 233, img: m6 },
      { id: 15, name: "wheat momos", price: 256, img: m7 },
      { id: 16, name: "chilly momos", price: 389, img: m4 },
    ],

    pizza: [
      { id: 17, name: "cream cheese pizza", price: 199, img: p1 },
      { id: 18, name: "garlic pizza", price: 199, img: p2 },
      { id: 19, name: "veg pizza", price: 199, img: p3 },
      { id: 20, name: "extra cheese pizza", price: 199, img: p5 },
      { id: 21, name: "chicken pizza", price: 199, img: p4 },
      { id: 22, name: "spicy pizza", price: 199, img: p5 },
      { id: 23, name: "panner pizza", price: 199, img: p6 },
      { id: 24, name: "momos pizza", price: 199, img: item7 },
    ],

    sandwich: [
      { id: 25, name: "veg sandwich", price: 199, img: c1 },
      { id: 26, name: "panner sandwich", price: 239, img: c2 },
      { id: 27, name: "ice cream sandwich", price: 499, img: c3 },
      { id: 28, name: "choco sandwich", price: 199, img: c4 },
      { id: 29, name: "banana sandwich", price: 249, img: c5 },
      { id: 30, name: "chicken sandwich", price: 399, img: c6 },
      { id: 31, name: "cheese sandwich", price: 269, img: c3 },
      { id: 32, name: "spicy sandwich", price: 349, img: item1 },
    ],

    pancake: [
      { id: 33, name: "honey cake", price: 199, img: k1 },
      { id: 34, name: "banana cake", price: 209, img: k2 },
      { id: 35, name: "mini pan cake", price: 299, img: k3 },
      { id: 36, name: "butter cake", price: 199, img: k4 },
      { id: 37, name: "choco cake", price: 389, img: k5 },
      { id: 38, name: "eggless cake", price: 399, img: k6 },
      { id: 39, name: "topping cake", price: 499, img: k7 },
      { id: 40, name: "regular pan cake", price: 299, img: item2 },
    ],
  };

  


  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="menu">
      <h2 style={{ color: "violet" }}>Our Menu</h2>

      {categoryOrder.map((category) => (
        <div key={category} className="category-section">

          {/* MARQUEE */}

          <div className="marquee">
            <div className="marquee-text">
              {categoryEmoji[category]} {category.toUpperCase()} SPECIALS 🔥
            </div>
          </div>

          {/* TITLE */}

          <h3 className="category-title">
            {categoryEmoji[category]} {category.toUpperCase()}
          </h3>

          <div className="menu-items">
            {menuitems[category].map((item) => (
              <div className="card" key={item.id}>
                <img src={item.img} alt={item.name} />
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

               
                <button onClick={() => addToCart(item)}>🛒Add To Cart</button>

               
               
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  )
};

export default Menu;
