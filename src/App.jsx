import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'

import ContactPage from './pages/ContactPage'
import Register from './components/Register'
import AboutPage from './pages/AboutPage'
import PrivateRout from './components/privateRout/PrivateRout'

const App = () => {
  return (
  
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/menu' element={<Menu/>}/>
      <Route path='/cart' element={
        <PrivateRout>
          <Cart/>
        </PrivateRout>
      }/>
      <Route path='/about' element={<AboutPage/>}/>
      <Route path='/contact' element={<ContactPage/>}/>
      <Route path='/login' element={<Home/>}/>
      <Route path='/register' element={<Register/>}/>
    </Routes>

    
  )
}

export default App