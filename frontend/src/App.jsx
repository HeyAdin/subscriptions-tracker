import './App.css'
import { ContainerWrapper } from './components/ContainerWrapper'
import { Signup } from './pages/Signup'

function App() {
  return (
    <div className='min-h-screen bg-radial from-[#D1E0CE] via-[#dae4d4] to-[#CAE8DE]'>
      <ContainerWrapper>
        <Signup />
      </ContainerWrapper>
    </div>
  )
}

export default App
