import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import type { Product } from "../types/Product";
import { saveUser } from "../redux/slices/user";
import { saveProducts } from "../redux/slices/products";

const Create = () => {
  const [price, setPrice] = useState(0);
    const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
    const [descripcion, setDescription] = useState("");
      const [image, setImage] = useState("");

  const navigate = useNavigate();
      const dispatch = useDispatch();

  const handleCreate = () => {
    const newProduct: Product = {
        id: Math.floor(Math.random()*10000),
        price: price,
        title: title,
        category: category,
        description: descripcion,
        image: image
    }

    dispatch(saveProducts(newProduct));
    navigate("/store")
  };

  return (
    <>
      <input
        type="text"
        placeholder="Ingresa título"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
      />

            <input
        type="number"
        placeholder="Ingresa precio"
        value={price}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setPrice(Number(e.target.value))
        }
      />

            <input
        type="text"
        placeholder="Ingresa categoria"
        value={category}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setCategory(e.target.value)
        }
      />

            <input
        type="text"
        placeholder="Ingresa descripcion"
        value={descripcion}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setDescription(e.target.value)
        }
      />

            <input
        type="text"
        placeholder="Ingresa imagen"
        value={image}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setImage(e.target.value)
        }
      />

      <button onClick={handleCreate}>Crear Producto</button>
    </>
  );
};

export default Create;