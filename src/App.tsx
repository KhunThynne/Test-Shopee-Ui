
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import RouteReact from './reactRouter'
import shopeeBox from './assets/shopeeBox.gif'

const App = () => {
  //const [count, setCount] = useState(0)

  return (
    <>




  <img src={shopeeBox} alt="box" className='fixed  right-10 md:right-52 ' style={{bottom:"80px" ,width:"100px"}} />
        

      <RouteReact />


    </>
  )
}

export default App
