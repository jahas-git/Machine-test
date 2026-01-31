
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import BookDetails from './pages/BookDetails.jsx'
import Cart from './pages/Cart.jsx'
import AppNavbar from './components/AppNavbar.jsx'
import { ToastContainer } from 'react-toastify'
import { useState } from 'react'
import MobileFooter from './components/MobileFooter.jsx'


function App() {
  const [searchQuery, setSearchQuery] = useState("") 

  return (
    <>
    <AppNavbar onSearch={setSearchQuery}/>
    <Routes>
      <Route path='/' element={<Home  searchQuery={searchQuery}/>}/>
      <Route path='/book/:id' element={<BookDetails/>}/>
      <Route path='/cart' element={<Cart/>}/>
     </Routes>
     <MobileFooter/>
     <ToastContainer
           position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  )
}

export default App
