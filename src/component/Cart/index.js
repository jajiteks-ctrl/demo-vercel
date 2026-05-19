

const Cart = ({ newCart }) => {

    return (
        <div>

            {newCart.map((items) => (
                <div>
                    <h1>{items.title}</h1>
                    <img src={items.image} alt="" />
                    <p>Price : {items.price}</p>

                </div>
            ))}

        </div>

    )
}
export default Cart