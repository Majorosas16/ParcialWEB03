import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import type { userType } from "../types/User";
import { saveUser } from "../redux/slices/user";

const Login = () => {
  const [inputValue, setInputValue] = useState("");
  const navigate = useNavigate();
    const [role, setRole] = useState("");
      const dispatch = useDispatch();

  const handleCreate = () => {
    const newUser: userType = {
        id: Math.floor(Math.random()*10000),
        name: inputValue,
        role: role
    }

    dispatch(saveUser(newUser));
    navigate("/store")
  };

  return (
    <>
      <input
        type="text"
        placeholder="Ingresa tu nombre"
        value={inputValue}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInputValue(e.target.value)
        }
      />
        <input
        type="radio"
        name="role"
        value="manager"
        checked= {role === "manager"}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setRole(e.target.value)
        }
      />
      Manager
              <input
        type="radio"
        name="role"
        value="customer"
        checked= {role === "customer"}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setRole(e.target.value)
        }
      />
      Costumer
      <button onClick={handleCreate}>Crear usuario</button>
    </>
  );
};

export default Login;