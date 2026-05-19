import Cart from "./component/Cart"
import Product from "./component/Product"
import {useState} from "react"
import Dynamic from "./Dynamic"
import "./index.css"
// import ChildA from "./component/ChildA"
import ChildB from "./component/ChildB"


const App = ()=>{

  const [cart,setCart] = useState([])

  const addItems = (product)=>{
    setCart([...cart,product])

  }

  return (

    <div>
      <h1 className = "bg-red-400 text-white text-center p-5">Lifting up state</h1>

      <Product newProducts = {addItems} />
      <Cart newCart = {cart}/>

      <Dynamic/>

      {/* <ChildA/> */}
      <ChildB/>
    </div>
  )
}

export default App