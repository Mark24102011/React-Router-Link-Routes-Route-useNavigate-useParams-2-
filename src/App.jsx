import './App.css'
import { Link, Route, Routes } from "react-router-dom";
import { useCallback, useState } from "react";
import Greeting from './pages/Greeting';
import AddMoney from './pages/AddMoney';
import Products from './pages/Products';
import ExistProduct from './pages/ExistProduct';
import Error from './pages/Error';

function App() {

  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("contacts")) || []
  })

  const [balance, setBalance] = useState(0)

  const increment = useCallback(() => {
    setBalance((c) => c + 10);
  }, []);

  const [product, setProduct] = useState([])

  const lastUser = users[users.length - 1]

  return (
    <>
      <div className="info">
        <h2>Your name: {lastUser}</h2>
        <h2>Your balance: {balance}</h2>
      </div>

      <Link to="/">Home</Link> | {" "}
      <Link to="/addmoney">Add money</Link> | {" "}
      <Link to="/products">Products</Link> | {" "}
      <Link to="/existproducts">Exist product</Link> | {" "}
      <Link to="/greeting">Sign in</Link>

      <Routes>
        <Route 
          path='/greeting' 
          element={<Greeting users={users} setUsers={setUsers} />} 
        />
        <Route 
          path='/addmoney' 
          element={<AddMoney handleClick={increment} balance={balance} setBalance={setBalance}/>} 
        />
        <Route 
          path='/products' 
          element={<Products money={balance} setMoney={setBalance} setProduct={setProduct}/>} 
        />
        <Route 
          path='/existproducts' 
          element={<ExistProduct product={product}/>} 
        />
        <Route 
          path='*' 
          element={<Error />} 
        />
      </Routes>
    </>
  )
}

export default App