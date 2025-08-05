import './App.css'
import { ContainerWrapper } from './components/ContainerWrapper'
import { Signin } from './pages/Signin'
import { Signup } from './pages/Signup'

function App() {
  return (
    <div className='min-h-screen bg-gradient-to-tr from-[#7d5bd3] via-[#473180] to-[#0b0027] text-white'>
      <ContainerWrapper>
        <Signup />
      </ContainerWrapper>
    </div>
  )
}

export default App
