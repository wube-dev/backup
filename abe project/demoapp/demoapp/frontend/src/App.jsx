import {BrowserRouter, Route,Routes } from 'react-router'
import Home from './pages/Home'
import Login from "./pages/Login";
import AddEmployee from '\./pages/AddEmployee'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AddEmployee" element={<AddEmployee />} />
        <Route path="/Login" element={<Login/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
