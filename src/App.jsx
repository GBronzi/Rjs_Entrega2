
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Home from './Components/Home';
import About from './Components/About';
import Error from './Components/Error';
import Layout from './Components/Layout';
import ItemListContainer from './Components/ItemListContainer';
import ItemDetailContainer from './Components/ItemDetailContainer';
import Cart from './Components/Cart';

function App() {


  return (
    <>
    <CartProvider>
      <BrowserRouter>
      <Layout/>
        <Routes>
          <Route path="/" element={<Layout/>}/>
            <Route index element={<Home/>}/>
            <Route path="/products" element={<ItemListContainer/>}/>
            <Route path="/products/:id" element={<ItemDetailContainer/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="*" element={<Error/>}/>
        </Routes>
      </BrowserRouter>
    </CartProvider>
    </>
  )
}

export default App
