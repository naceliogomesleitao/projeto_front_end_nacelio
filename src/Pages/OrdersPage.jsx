import { Link } from "react-router";
import styled from "styled-components";

const PageWrapper = styled.section`
  padding: 50px 100px;
  background-color: var(--light-gray-3);
  font-family: 'Inter', sans-serif;
  min-height: 65vh;
  box-sizing: border-box;

  @media (max-width: 900px) {
    padding: 30px 20px;
  }
`;

const LayoutGrid = styled.div`
  display: flex;
  gap: 28px;
  align-items: flex-start;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const SidebarMenu = styled.aside`
  width: 280px;
  background-color: var(--white);
  border-radius: 6px;
  padding: 28px;
  flex-shrink: 0;

  @media (max-width: 900px) {
    display: none;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;

    li {
      font-size: 14px;
      font-weight: 500;
      color: var(--dark-gray-2);
      padding-bottom: 14px;
      border-bottom: 1px solid var(--light-gray-2);
      cursor: pointer;

      &:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }

      &.active {
        color: var(--primary);
        font-weight: 700;
      }
    }
  }
`;

const OrdersCard = styled.div`
  flex: 1;
  width: 100%;
  background-color: var(--white);
  border-radius: 6px;
  padding: 30px;
  box-sizing: border-box;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--light-gray-2);
    padding-bottom: 18px;
    margin-bottom: 20px;

    h2 {
      font-size: 18px;
      font-weight: 700;
      color: var(--dark-gray-2);
      margin: 0;
    }

    span {
      font-size: 14px;
      font-weight: 700;
      color: var(--dark-gray-2);

      @media (max-width: 600px) {
        display: none;
      }
    }
  }
`;

const OrderItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  border-bottom: 1px solid var(--light-gray-2);
  gap: 16px;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }

  .product-side {
    display: flex;
    align-items: center;
    gap: 16px;

    img {
      width: 72px;
      height: 58px;
      background-color: #E2E3FF;
      border-radius: 4px;
      object-fit: contain;
      padding: 6px;
    }

    .details {
      display: flex;
      flex-direction: column;
      gap: 4px;

      span.order-num {
        font-size: 12px;
        color: var(--light-gray);
      }

      h4 {
        font-size: 15px;
        font-weight: 700;
        color: var(--dark-gray);
        margin: 0;
      }
    }
  }

  .status-side {
    font-size: 14px;
    font-weight: 700;
    color: #F6AA1C;
    white-space: nowrap;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;

  p {
    color: var(--dark-gray-3);
    margin-bottom: 20px;
  }

  a {
    display: inline-block;
    background-color: var(--primary);
    color: var(--white);
    padding: 12px 28px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 700;
    font-size: 14px;
  }
`;

const OrdersPage = () => {
  const orders = JSON.parse(localStorage.getItem("dripstore_orders") || "[]");

  return (
    <PageWrapper>
      <LayoutGrid>
        <SidebarMenu>
          <ul>
            <li>Meu Perfil</li>
            <li className="active">Meus Pedidos</li>
            <li>Minhas Informações</li>
            <li>Métodos de Pagamento</li>
          </ul>
        </SidebarMenu>

        <OrdersCard>
          <div className="card-header">
            <h2>Meus Pedidos</h2>
            <span>STATUS</span>
          </div>

          {orders.length === 0 ? (
            <EmptyState>
              <p>Você ainda não realizou nenhum pedido.</p>
              <Link to="/produtos">Explorar Produtos</Link>
            </EmptyState>
          ) : (
            orders.map((order) =>
              order.items.map((item, idx) => (
                <OrderItemRow key={`${order.id}-${idx}`}>
                  <div className="product-side">
                    <img src={item.image} alt={item.name} />
                    <div className="details">
                      <span className="order-num">
                        Pedido nº {order.id} • {order.date} • Qtd: {item.quantity}
                      </span>
                      <h4>{item.name}</h4>
                    </div>
                  </div>
                  <div className="status-side">{order.status}</div>
                </OrderItemRow>
              ))
            )
          )}
        </OrdersCard>
      </LayoutGrid>
    </PageWrapper>
  );
};

export default OrdersPage;
