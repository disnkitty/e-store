import './index.css';
const productData = [
  {
    name: 'Laptop Pro',
    description: 'High-performance laptop for professionals.',
    price: 1200,
    photoName: '/laptop.png',
    soldOut: false,
  },
  {
    name: 'Smartphone X',
    description: 'Latest model with stunning display.',
    price: 800,
    photoName: '/smartphone.png',
    soldOut: false,
  },
  {
    name: 'Wireless Headphones',
    description: 'Noise-cancelling headphones with great sound quality.',
    price: 200,
    photoName: '/headphones.png',
    soldOut: false,
  },
  {
    name: 'Smartwatch Z',
    description: 'Stylish smartwatch with fitness tracking features.',
    price: 150,
    photoName: '/smartwatch.png',
    soldOut: false,
  },
  {
    name: 'Gaming Console',
    description: 'Powerful gaming console for endless fun.',
    price: 400,
    photoName: '/console.png',
    soldOut: true,
  },
  {
    name: '4K TV',
    description: 'Ultra HD television with vibrant colors.',
    price: 1000,
    photoName: '/tv.png',
    soldOut: false,
  },
];
function App() {
  return (
    <>
      <Header />
      <Catalog />
      <Footer />
    </>
  );
}

function Header() {
  const hour = new Date().getHours();
  const openHours = 9;
  const closeHours = 21;
  let isOpen;

  isOpen = hour >= openHours && hour < closeHours;
  return (
    <header className="header">
      <h1>Electronic store</h1>
      <nav className="nav">
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#catalog">Catalog</a>
          </li>
          <li>
            <a href="#about us">About us</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
      <div className="working-hours">
        {isOpen ? (
          <p>
            We are currently open. Open from {openHours}:00 to {closeHours}:00
          </p>
        ) : (
          <p>
            We are closed now. Open from {openHours}:00 to {closeHours}:00
          </p>
        )}
      </div>
    </header>
  );
}
function Catalog() {
  return (
    <main className="catalog">
      <ul className="products">
        {productData.map((product) => (
          <Product key={product.name} obj={product} />
        ))}
      </ul>
    </main>
  );
}

function Product({ obj }) {
  const isSoldOut = obj.soldOut
  return (
    <li className={`product ${isSoldOut ? "sold-out" : ' '}`}>
      <img src={obj.photoName} alt={obj.name} />
      <div>
        <h3>{obj.name}</h3>
        <p>{obj.description}</p>
        <span>{isSoldOut ? 'SOLD-OUT' : obj.price}</span>
      </div>
    </li>
  );
}

function Footer() {
  return <footer className="footer">Footer</footer>;
}

export default App;
