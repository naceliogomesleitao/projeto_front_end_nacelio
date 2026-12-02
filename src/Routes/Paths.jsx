import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../Pages/Home";
import ProductViewPage from "../Pages/ProductViewPage";
import PageLayout from "../layouts/PageLayout";
import NotFound from "../Pages/NotFound";
import ProductListingPage from "../Pages/ProductListingPage";
import CategoriesPage from "../Pages/CategoriesPage";
import RegisterPage from "../Pages/RegisterPage";
import LoginPage from "../Pages/LoginPage";
import OrdersPage from "../Pages/OrdersPage";
import { CartProvider } from "../contexts/CartContext";
import CartDrawer from "../components/CartDrawer";

const Paths = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <CartDrawer />
        <Routes>
          <Route path="/" element={<PageLayout />}>
            <Route index element={<Home />} />
            <Route path="/produtos" element={<ProductListingPage />} />
            <Route path="/categorias" element={<CategoriesPage />} />
            <Route path="/product/:id" element={<ProductViewPage />} />
            <Route path="/produto/:id" element={<ProductViewPage />} />
            <Route path="/cadastrese" element={<RegisterPage />} />
            <Route path="/entrar" element={<LoginPage />} />
            <Route path="/meus-pedidos" element={<OrdersPage />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default Paths;
