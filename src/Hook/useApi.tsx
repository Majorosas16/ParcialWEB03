import { useState, useEffect } from "react";

const useApi = () => {
    const [api, setApi] = useState([]);
    // const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    //Option 1
    useEffect(() => {
    const getUsers = async () => {
      try {
        const datos = await fetch('https://fakestoreapi.com/products?limit=20').then((res) => res.json());
        setApi(datos);
      } catch (error) {
        console.error(error)
        // setError(error)
      } finally {
        setLoading(false);
      }
    }
    getUsers();
  },[])

  return { api, loading }
}

export default useApi;