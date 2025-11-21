import type { Product } from "../types/Product";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveCart } from "../redux/slices/products";
import { deleteProducts } from "../redux/slices/products";

const CardProduct = ({id, title, price, category, description, image }: Product) => {
  const navigate = useNavigate()
      const dispatch = useDispatch();

      const handleAdd = () => {
        dispatch(saveCart({id,title,price,category,description,image}));
        navigate("/store")
      };

        const handleDelete = () => {
        dispatch(deleteProducts(id));
      };

        const handleDetail = () => {
        dispatch(deleteProducts(id));
      };

    return(
        <>
        <h1>{title}</h1>
        <img src={image} alt={title}></img>
           <p>{id}</p>
           <p>{price}</p>
           <p>{category}</p>
           <p>{description}</p>
           <button onClick={handleAdd}>Agregar al carrito</button>
                      <button onClick={handleDelete}>Eliminar Producto</button>
                      <button onClick={handleDetail}>Ver detalles</button>
        </>
    )
}

export default CardProduct;

