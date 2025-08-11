import './App.css'
import { ContainerWrapper } from './components/ContainerWrapper'
import { Dashboard } from './pages/Dashboard'
import { Signin } from './pages/Signin'
import { Signup } from './pages/Signup'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div className='min-h-screen bg-gradient-to-bl from-dark-purple to-main-purple text-white'>
      <BrowserRouter>
        <Routes>
          <Route path='/sign-up' element={<ContainerWrapper><Signup /></ContainerWrapper>} />
          <Route path='/sign-in' element={<ContainerWrapper><Signin /></ContainerWrapper>} />
        </Routes>
      </BrowserRouter>
      
    </div>

  )
}

export default App
