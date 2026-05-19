import { useEffect,useState } from "react"
import axios from "axios"
import "./index.css"

const Product = ({newProducts}) => {

    const [product, setProducts] = useState([])

   
    useEffect(() => {
        const getAllProducts = async () => {
            try {

                const res = await axios.get("https://fakestoreapi.com/products")
                console.log(res.data)
                setProducts(res.data)


            }
            catch (err) {
                console.log("Something went to wrong ", err)

            }
        }
        getAllProducts()
    }, [])
    return (
        <div className = "parent-container">
            {product.map((item) => (
                <div key = {item.id}>
                    <h4>{item.title}</h4>
                    <img src = {item.image} alt = "" />
                    <p>Price : {item.price}</p>

                    <button onClick = {()=>newProducts(item)}>Add to cart</button>
                </div>
            ))}
        </div>

    )
}
export default Product