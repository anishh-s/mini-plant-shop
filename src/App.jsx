import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store, add, remove } from "./redux/store";

const plants = [
  { id: 1, name: "Aloe Vera", price: 10 },
  { id: 2, name: "Snake Plant", price: 15 },
  { id: 3, name: "Peace Lily", price: 20 },
];

function Header() {
  const count = useSelector(s => s.cart.count);
  return (
    <nav style={{ background: "#4caf50", padding: 10 }}>
      <Link to="/" style={{ color: "#fff", marginRight: 10 }}>Home</Link>
      <Link to="/cart" style={{ color: "#fff" }}>🛒 {count}</Link>
    </nav>
  );
}

function Home() {
  const dispatch = useDispatch();
  const items = useSelector(s => s.cart.items);
  return (
    <div style={{ padding: 20 }}>
      <h1>Mini Plant Shop</h1>
      <p>Buy your favorite indoor plants.</p>
      {plants.map(p => (
        <div key={p.id}>
          <span>{p.name} - ${p.price}</span>
          <button
            onClick={() => dispatch(add(p))}
            disabled={items.find(i => i.id === p.id)}
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

function Cart() {
  const { items } = useSelector(s => s.cart);
  const dispatch = useDispatch();
  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>
      {items.map(i => (
        <div key={i.id}>
          {i.name} - ${i.price}
          <button onClick={() => dispatch(remove(i.id))}>Remove</button>
        </div>
      ))}
      <p>Total: ${items.reduce((t, i) => t + i.price, 0)}</p>
      <Link to="/">Continue Shopping</Link>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
