
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Components/Home';
import Error from './Components/Error';
import Layout from './Components/Layout';
import ItemListContainer from './Components/ItemListContainer';
import ItemDetailContainer from './Components/ItemDetailContainer';

function App() {


  return (
    <>
    <BrowserRouter>
    <Layout/>
      <Routes>
        <Route path="/" element={<Layout/>}/>
          <Route index element={<Home/>}/>
          <Route path="/products" element={<ItemListContainer/>}/>
          <Route path="/products/:id" element={<ItemDetailContainer/>}/>
          <Route path="*" element={<Error/>}/>
      </Routes>
    </BrowserRouter> 
    </>
  )
}

export default App
