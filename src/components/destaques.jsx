import { Link } from "react-router";
import styled from "styled-components";

const SectionContainer = styled.section`
  padding: 40px 100px;
  background-color: var(--light-gray-3);
  font-family: 'Inter', sans-serif;
  text-align: left;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 900px) {
    padding: 32px 20px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: var(--dark-gray-2);
  margin: 0 0 20px 0;

  @media (max-width: 900px) {
    font-size: 18px;
  }
`;

const CardsGrid = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  width: 100%;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const Card = styled.div`
  flex: 1;
  background-color: #D8E3F2;
  border-radius: 8px;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  position: relative;
  overflow: hidden;
  min-height: 230px;
  box-sizing: border-box;

  @media (max-width: 900px) {
    min-height: 210px;
  }
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  z-index: 2;
  height: 100%;
  min-height: 180px;
  justify-content: space-between;

  .badge {
    background-color: #E7FF86;
    color: var(--dark-gray);
    font-size: 12px;
    font-weight: 700;
    padding: 6px 12px;
    border-radius: 20px;
    text-transform: uppercase;
  }

  .btn-buy {
    display: inline-block;
    background-color: var(--white);
    color: var(--primary);
    text-decoration: none;
    border-radius: 8px;
    padding: 12px 30px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
      transform: scale(1.05);
    }
  }
`;

const CardImage = styled.img`
  position: absolute;
  right: 0;
  bottom: 0;
  height: 85%;
  max-width: 75%;
  object-fit: contain;
  z-index: 1;
`;

const Destaques = () => {
  return (
    <SectionContainer>
      <SectionTitle>Coleções em destaque</SectionTitle>
      
      <CardsGrid>
        <Card>
          <CardContent>
            <span className="badge">30% OFF</span>
            <Link to="/produtos" className="btn-buy">Comprar</Link>
          </CardContent>
          <CardImage src="/collection-1.png" alt="Coleção Supreme" />
        </Card>

        <Card>
          <CardContent>
            <span className="badge">30% OFF</span>
            <Link to="/produtos" className="btn-buy">Comprar</Link>
          </CardContent>
          <CardImage src="/collection-2.png" alt="Coleção Adidas" />
        </Card>

        <Card>
          <CardContent>
            <span className="badge">30% OFF</span>
            <Link to="/produtos" className="btn-buy">Comprar</Link>
          </CardContent>
          <CardImage src="/collection-3.png" alt="Coleção Beats" />
        </Card>
      </CardsGrid>
    </SectionContainer>
  );
};

export default Destaques;
