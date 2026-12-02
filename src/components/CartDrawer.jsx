import { useNavigate } from "react-router";
import styled from "styled-components";
import { useCart } from "../contexts/CartContext";

const Backdrop = styled.div`
  display: ${(props) => (props.$open ? "block" : "none")};
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: 1100;
`;

const DrawerContainer = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  max-width: 90vw;
  height: 100vh;
  background-color: var(--white);
  z-index: 1101;
  padding: 28px 24px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-family: 'Inter', sans-serif;
  transform: ${(props) => (props.$open ? "translateX(0)" : "translateX(100%)")};
  transition: transform 0.25s ease;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--light-gray-2);
  padding-bottom: 16px;

  h3 {
    font-size: 18px;
    font-weight: 700;
    color: var(--dark-gray-2);
    margin: 0;
  }

  button {
    background: transparent;
    border: none;
    font-size: 20px;
    cursor: pointer;
    color: var(--dark-gray-2);
  }
`;

const ItemsList = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0;
`;

const CartItem = styled.div`
  display: flex;
  gap: 14px;
  align-items: center;
  border-bottom: 1px solid var(--light-gray-3);
  padding-bottom: 12px;

  img {
    width: 68px;
    height: 68px;
    background-color: #E2E3FF;
    border-radius: 6px;
    object-fit: contain;
    padding: 6px;
  }

  .info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;

    h4 {
      font-size: 14px;
      font-weight: 700;
      color: var(--dark-gray);
      margin: 0;
    }

    span.meta {
      font-size: 12px;
      color: var(--light-gray);
    }

    span.price {
      font-size: 15px;
      font-weight: 700;
      color: var(--dark-gray-2);
    }
  }

  .remove-btn {
    background: transparent;
    border: none;
    color: #EE4266;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
`;

const FooterBox = styled.div`
  border-top: 1px solid var(--light-gray-2);
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  .total-row {
    display: flex;
    justify-content: space-between;
    align-items: center;

    span {
      font-size: 16px;
      font-weight: 700;
      color: var(--dark-gray-2);
    }

    strong {
      font-size: 20px;
      font-weight: 700;
      color: var(--primary);
    }
  }

  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;

    .btn-clear {
      background: transparent;
      border: none;
      color: var(--dark-gray-2);
      text-decoration: underline;
      font-size: 14px;
      cursor: pointer;
    }

    .btn-checkout {
      background-color: var(--primary);
      color: var(--white);
      border: none;
      border-radius: 8px;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;

      &:hover {
        background-color: var(--tertiary);
      }
    }
  }
`;

const CartDrawer = () => {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    const newOrder = {
      id: Math.floor(100000 + Math.random() * 900000), // Número de pedido de 6 dígitos
      date: new Date().toLocaleDateString("pt-BR"),
      status: "Produto em trânsito",
      total: totalPrice,
      items: cartItems,
    };

    const existingOrders = JSON.parse(localStorage.getItem("dripstore_orders") || "[]");
    localStorage.setItem("dripstore_orders", JSON.stringify([newOrder, ...existingOrders]));

    setIsCartOpen(false);
    clearCart();
    navigate("/meus-pedidos");
  };


  return (
    <>
      <Backdrop $open={isCartOpen} onClick={() => setIsCartOpen(false)} />
      <DrawerContainer $open={isCartOpen}>
        <HeaderRow>
          <h3>Meu Carrinho</h3>
          <button type="button" onClick={() => setIsCartOpen(false)}>✕</button>
        </HeaderRow>

        <ItemsList>
          {cartItems.length === 0 ? (
            <p style={{ color: "var(--light-gray)", textAlign: "center", marginTop: "40px" }}>
              Seu carrinho está vazio.
            </p>
          ) : (
            cartItems.map((item, index) => (
              <CartItem key={index}>
                <img src={item.image} alt={item.name} />
                <div className="info">
                  <h4>{item.name}</h4>
                  <span className="meta">
                    Tam: {item.size} | Qtd: {item.quantity}
                  </span>
                  <span className="price">
                    R$ {(Number(item.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  Remover
                </button>
              </CartItem>
            ))
          )}
        </ItemsList>

        {cartItems.length > 0 && (
          <FooterBox>
            <div className="total-row">
              <span>Valor total:</span>
              <strong>R$ {totalPrice.toFixed(2)}</strong>
            </div>

            <div className="actions">
              <button type="button" className="btn-clear" onClick={clearCart}>
                Esvaziar
              </button>
              <button type="button" className="btn-checkout" onClick={handleCheckout}>
                Finalizar Compra
              </button>
            </div>
          </FooterBox>
        )}
      </DrawerContainer>
    </>
  );
};

export default CartDrawer;
