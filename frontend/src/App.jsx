import './App.css'
import { ContainerWrapper } from './components/ContainerWrapper'
import { Dashboard } from './pages/Dashboard'
import { Signin } from './pages/Signin'
import { Signup } from './pages/Signup'

function App() {
  return (
    <div className='min-h-screen bg-gradient-to-bl from-dark-purple to-main-purple text-white'>
      {/* <ContainerWrapper> */}
        {/* <Signup /> */}
        {/* <Signin /> */}
      {/* </ContainerWrapper> */}
        <Dashboard />
    </div>
  )
}

export default App
