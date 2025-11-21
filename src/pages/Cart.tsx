import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import useApi from "../Hook/useApi";
import CardProduct from "../components/Product";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {loading} = useApi();
    const navigate = useNavigate()

  const cart = useSelector((state: RootState) => state.products.cart);
  console.log(cart)

  if(loading) return <p>Cargando.....</p>

    return (
    <>
     <button onClick={()=> navigate(-1)}>Volver</button>
    <h2>Tu carrito aquí</h2>

    {cart.map((element, i) => {
        return(
        <CardProduct 
        key={i}
        id={element.id} title={element.title} category={element.category} price={element.price} description={element.description} image={element.image}
        />
        )

})}

    </>
  );

  }

export default Cart;