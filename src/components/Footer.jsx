import { Link } from "react-router";
import styled from "styled-components";
import logoFooter from "../assets/logo-footer.svg";
import facebookIcon from "../assets/facebook.svg";
import instagramIcon from "../assets/instagram.svg";
import twitterIcon from "../assets/twitter.svg";

const FooterContainer = styled.footer`
  background-color: #1f1f1f;
  padding: 60px 100px 30px 100px;
  display: flex;
  flex-direction: column;
  font-family: 'Inter', sans-serif;
  color: #ffffff;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 900px) {
    padding: 40px 24px 24px 24px;
  }
`;

const FooterBlack = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  gap: 40px;
  text-align: left;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 32px;
  }
`;

const LogoColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 300px;

  @media (max-width: 900px) {
    max-width: 100%;
  }

  h5 {
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    color: #ffffff;
    margin: 0;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 24px;

  img {
    height: 20px;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.75;
    }
  }
`;

const NavColumn = styled.div`
  min-width: 130px;

  h4 {
    font-size: 16px;
    font-weight: 600;
    margin: 0 0 20px 0;
    color: #ffffff;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  li, a {
    font-size: 14px;
    color: #ffffff;
    text-decoration: none;
    cursor: pointer;
    line-height: 24px;

    &:hover {
      opacity: 0.8;
    }
  }
`;

const Hr = styled.hr`
  border: 0;
  border-top: 2px solid rgba(255, 255, 255, 0.1);
  margin: 40px 0 20px 0;
`;

const Copyright = styled.div`
  text-align: center;
  font-size: 14px;
  color: #ffffff;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterBlack>
        <LogoColumn>
          <img
            src={logoFooter}
            alt="Digital Store Logo"
            style={{ height: "44px", width: "180px" }}
          />
          <h5>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore.
          </h5>
          <SocialIcons>
            <img src={facebookIcon} alt="Facebook" />
            <img src={instagramIcon} alt="Instagram" />
            <img src={twitterIcon} alt="Twitter" />
          </SocialIcons>
        </LogoColumn>

        <NavColumn>
          <h4>Informação</h4>
          <ul>
            <li>Sobre Drip Store</li>
            <li>Segurança</li>
            <li>Wishlist</li>
            <li>Blog</li>
            <li>Trabalhe conosco</li>
            <li><Link to="/meus-pedidos">Meus Pedidos</Link></li>
          </ul>
        </NavColumn>

        <NavColumn>
          <h4>Categorias</h4>
          <ul>
            <li><Link to="/produtos?filter=Camiseta">Camisetas</Link></li>
            <li><Link to="/produtos?filter=Calça">Calças</Link></li>
            <li><Link to="/produtos?filter=Boné">Bonés</Link></li>
            <li><Link to="/produtos?filter=Headphone">Headphones</Link></li>
            <li><Link to="/produtos?filter=Tênis">Tênis</Link></li>
          </ul>
        </NavColumn>

        <NavColumn>
          <h4>Contato</h4>
          <ul>
            <li>
              Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161
            </li>
            <li>(85) 3051-3411</li>
          </ul>
        </NavColumn>
      </FooterBlack>

      <Hr />

      <Copyright>© 2026 Digital College</Copyright>
    </FooterContainer>
  );
};

export default Footer;
