import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Store from "./pages/Store";
import Login from "./pages/Login";
import Create from "./pages/CreateProduct";
import Cart from "./pages/Cart";
import Details from "./pages/Details";

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          ></Route> */}
          <Route path="/store" element={<Store />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/create" element={<Create />}></Route>
          <Route path="/wishlist" element={<Cart />}></Route>
                    <Route path="/details" element={<Details />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
