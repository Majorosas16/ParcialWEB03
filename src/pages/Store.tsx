import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../redux/store";
import useApi from "../Hook/useApi";
import { useEffect } from "react";
import { saveApi } from "../redux/slices/products";
import CardProduct from "../components/Product";
import { toogleChangeRole } from "../redux/slices/user";

const Store = () => {
  const {api, loading} = useApi();
    const dispatch = useDispatch();
    const navigate = useNavigate();

  const apiData = useSelector((state: RootState) => state.products.apiData);
  console.log(apiData);

  const users = useSelector((state: RootState) => state.users.user);
  console.log(users);


  useEffect(()=>{

    if (apiData.length === 0 && api.length >0 ){
        dispatch(saveApi(api));
    }
  },[dispatch, api, apiData])

//     const handleIncrement = () => {
//     dispatch(increment());
//   };

//   const handleName = () => {
//     dispatch(setNameState(inputValue));
//   };

  if(loading) return <p>Cargando.....</p>

    return (
    <>
    <button onClick={()=> navigate("/login")}>ir al login</button>
        <button onClick={()=> navigate("/create")}>Crear producto</button>
                <button onClick={()=> navigate("/wishlist")}>Ver el carrito</button>

    {users && (
    <>
    <h2>Usuario actual:</h2>
        <p>Id usuario: {users.id}</p>
        <p>Nombre usuario: {users.name}</p>
        <p>rol usuario: {users.role}</p>
        <button onClick={()=> dispatch(toogleChangeRole({id: users.id}))}
            >Cambiar Rol</button>
    </>

)}

    <h2>Productos:</h2>

    {apiData.map((element, i) => {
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

export default Store;