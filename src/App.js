import logo from './logo.svg';
import './App.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesa from './components/Mpesa';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';


function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
    
       <h1>AJIRA GIG</h1>
      </header>
      <Navbar/>

    
    
      <Routes>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/Signin' element={<Signin/>}/>
        <Route path='/Addproduct' element={<Addproduct/>}/>
        <Route path='/Getproduct' element={<Getproduct/>}/>
        <Route path='/Mpesa' element={<Mpesa/>}/>
      </Routes>
        

  

      <footer className='App-footer'>
        <h1>YOUR PARTNERS AJIRA</h1>
      </footer>
    </div>
    </BrowserRouter>
    
  );
}

export default App