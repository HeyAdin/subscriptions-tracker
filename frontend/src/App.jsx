import React ,{ Suspense } from 'react';
import './App.css'
import { ContainerWrapper } from './components/ContainerWrapper'
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Signin = React.lazy(() => import('./pages/Signin'));
const Signup = React.lazy(() => import('./pages/Signup'));
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div className='min-h-screen bg-gradient-to-bl from-dark-purple to-main-purple text-white'>
      <BrowserRouter>
        <Routes>
          <Route path='/sign-up' element={<Suspense fallback={"loading..."}><ContainerWrapper><Signup /></ContainerWrapper></Suspense>} />
          <Route path='/sign-in' element={<Suspense fallback={"loading..."}><ContainerWrapper><Signin /></ContainerWrapper></Suspense>} />
          <Route path='/' element={<Suspense fallback={"loading..."}><Dashboard /></Suspense>} />
        </Routes>
      </BrowserRouter>

    </div>

  )
}

export default App
