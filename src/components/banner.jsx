import { Link } from "react-router";
import styled from "styled-components";

const HeroContainer = styled.section`
  background-color: var(--light-gray-3); /* #F5F5F5 */
  padding: 80px 100px 100px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  position: relative;
  font-family: 'Inter', sans-serif;
  text-align: left;
  overflow: hidden;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 900px) {
    flex-direction: column-reverse;
    padding: 32px 24px 64px;
    text-align: center;
    gap: 24px;
  }
`;

const ContentSide = styled.div`
  max-width: 510px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 2;

  @media (max-width: 900px) {
    align-items: center;
    gap: 16px;
  }

  .subtitle {
    color: var(--warning); /* #F6AA1C */
    font-size: 16px;
    font-weight: 700;
    margin: 0;

    @media (max-width: 900px) {
      color: var(--primary);
      font-size: 14px;
    }
  }

  h1 {
    font-size: 64px;
    font-weight: 800;
    color: var(--dark-gray); /* #1F1F1F */
    line-height: 1.1;
    margin: 0;
    letter-spacing: -1px;

    span {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

    @media (max-width: 900px) {
      font-size: 36px;
      letter-spacing: -0.5px;
    }
  }

  .description {
    color: var(--dark-gray-3); /* #666666 */
    font-size: 18px;
    line-height: 1.6;
    margin: 0;

    @media (max-width: 900px) {
      font-size: 14px;
    }
  }

  .btn-offers {
    display: inline-block;
    background-color: var(--primary); /* #C92071 */
    color: var(--white);
    text-decoration: none;
    border-radius: 8px;
    padding: 16px 40px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    align-self: flex-start;
    transition: background-color 0.2s, transform 0.2s;

    &:hover {
      background-color: var(--tertiary);
      transform: translateY(-2px);
    }

    @media (max-width: 900px) {
      align-self: stretch;
      text-align: center;
      padding: 14px 24px;
    }
  }
`;

const ImageSide = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;

  .tenis-img {
    max-width: 100%;
    max-height: 420px;
    height: auto;
    object-fit: contain;

    @media (max-width: 900px) {
      max-height: 240px;
    }
  }
`;

const Pontinhos = styled.div`
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: #CCCCCC;
    cursor: pointer;
    transition: background-color 0.2s;

    &.active {
      background-color: var(--primary);
    }
  }
`;

const Banner = () => {
  return (
    <HeroContainer>
      <ContentSide>
        <p className="subtitle">Melhores ofertas personalizadas</p>
        <h1>
          Queima de<br />
          estoque Nike <span>🔥</span>
        </h1>
        <p className="description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime, explicabo consequuntur doloremque aspernatur
        </p>
        <Link to="/produtos" className="btn-offers">Ver Ofertas</Link>
      </ContentSide>

      <ImageSide>
        <img src="/produc-image-5.jpeg" alt="Nike Air Force Red" className="tenis-img" />
      </ImageSide>

      <Pontinhos>
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </Pontinhos>
    </HeroContainer>
  );
};

export default Banner;
