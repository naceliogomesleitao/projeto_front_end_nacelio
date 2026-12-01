import { useCart } from "../contexts/CartContext";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import styled from "styled-components";
import logoHeader from "../assets/logo-header.svg";
import lupaIcon from "../assets/lupa.svg";
import miniCartIcon from "../assets/mini-cart.svg";

const HeaderContainer = styled.header`
  background-color: var(--white);
  padding: 30px 100px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  font-family: 'Inter', sans-serif;
  position: relative;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 960px) {
    padding: 20px;
    gap: 16px;
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 32px;

  @media (max-width: 960px) {
    gap: 12px;
  }
`;

const HamburgerButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  font-size: 26px;
  color: var(--dark-gray-2);
  cursor: pointer;
  padding: 4px;
  line-height: 1;

  @media (max-width: 960px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const LogoWrapper = styled(NavLink)`
  display: flex;
  align-items: center;
  flex-shrink: 0;

  img {
    height: 44px;
    width: auto;

    @media (max-width: 960px) {
      height: 28px;
    }
  }
`;

const SearchContainer = styled.form`
  position: relative;
  flex: 1;
  max-width: 560px;

  input {
    width: 100%;
    height: 48px;
    padding: 0 48px 0 20px;
    background-color: var(--light-gray-3);
    border: none;
    border-radius: 8px;
    font-size: 16px;
    color: var(--dark-gray-3);
    outline: none;
    box-sizing: border-box;

    &::placeholder {
      color: var(--light-gray);
    }
  }

  img {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    cursor: pointer;
  }

  @media (max-width: 960px) {
    display: ${(props) => (props.$mobileOpen ? "block" : "none")};
    max-width: 100%;
    width: 100%;
  }
`;

const ActionContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex-shrink: 0;

.cart-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  .cart-badge {
    position: absolute;
    top: -6px;
    right: -8px;
    background-color: var(--primary);
    color: var(--white);
    font-size: 11px;
    font-weight: 700;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }


  .desktop-auth {
    display: flex;
    align-items: center;
    gap: 24px;

    @media (max-width: 960px) {
      display: none;
    }
  }

  .btn-register {
    color: var(--dark-gray-2);
    text-decoration: underline;
    font-size: 16px;
    font-weight: 500;
    white-space: nowrap;

    &:hover {
      color: var(--primary);
    }
  }

  .btn-login {
    background-color: var(--primary);
    color: var(--white);
    padding: 12px 32px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: bold;
    font-size: 14px;
    transition: background 0.2s;

    &:hover {
      background-color: var(--tertiary);
    }
  }

  .user-greeting {
    font-size: 15px;
    font-weight: 600;
    color: var(--dark-gray-2);
    white-space: nowrap;
  }

  .btn-logout {
    background-color: transparent;
    color: var(--primary);
    border: 1px solid var(--primary);
    padding: 8px 18px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 14px;
    cursor: pointer;

    &:hover {
      background-color: var(--primary);
      color: var(--white);
    }
  }

  .mobile-search-btn {
    display: none;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 4px;

    img {
      width: 22px;
      height: 22px;
    }

    @media (max-width: 960px) {
      display: flex;
      align-items: center;
    }
  }

  .cart-icon {
    width: 24px;
    height: 24px;
    cursor: pointer;
  }

  @media (max-width: 960px) {
    gap: 14px;
  }
`;

const DesktopNavMenu = styled.nav`
  ul {
    display: flex;
    list-style: none;
    gap: 32px;
    padding: 0;
    margin: 0;
  }

  a {
    color: var(--dark-gray-2);
    text-decoration: none;
    font-size: 16px;
    font-weight: 500;
    padding-bottom: 4px;
    border-bottom: 2px solid transparent;

    &:hover,
    &.active {
      color: var(--primary);
      font-weight: bold;
      border-bottom: 2px solid var(--primary);
    }
  }

  @media (max-width: 960px) {
    display: none;
  }
`;

const MobileDrawerBackdrop = styled.div`
  display: ${(props) => (props.$open ? "block" : "none")};
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: 999;
`;

const MobileDrawer = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  width: 280px;
  max-width: 82vw;
  height: 100vh;
  background-color: var(--white);
  z-index: 1000;
  padding: 28px 24px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform: ${(props) => (props.$open ? "translateX(0)" : "translateX(-100%)")};
  transition: transform 0.25s ease;

  .drawer-top {
    display: flex;
    flex-direction: column;
    gap: 20px;

    .drawer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;

      span {
        font-size: 16px;
        font-weight: 700;
        color: var(--dark-gray-2);
      }

      button {
        background: transparent;
        border: none;
        font-size: 22px;
        color: var(--dark-gray-2);
        cursor: pointer;
      }
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;

      a {
        color: var(--dark-gray-2);
        text-decoration: none;
        font-size: 16px;
        font-weight: 500;
        display: inline-block;
        padding-bottom: 4px;
        border-bottom: 2px solid transparent;

        &.active {
          color: var(--primary);
          font-weight: 700;
          border-bottom-color: var(--primary);
        }
      }
    }
  }

  .drawer-footer {
    border-top: 1px solid var(--light-gray-2);
    padding-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    text-align: center;

    .btn-login-mobile {
      background-color: var(--primary);
      color: var(--white);
      padding: 12px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 700;
      font-size: 15px;
    }

    .btn-register-mobile {
      color: var(--dark-gray-2);
      text-decoration: underline;
      font-size: 15px;
    }

    .btn-logout-mobile {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 10px;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
    }
  }
`;

const Header = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const { totalItems, setIsCartOpen } = useCart();

  const token = localStorage.getItem("dripstore_token");
  const userEmail = localStorage.getItem("dripstore_user");
  const userName = userEmail ? userEmail.split("@")[0] : "";

  const handleSearch = (e) => {
    e.preventDefault();
    setMobileSearchOpen(false);
    if (searchTerm.trim()) {
      navigate(`/produtos?filter=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate("/produtos");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("dripstore_token");
    localStorage.removeItem("dripstore_user");
    setMenuOpen(false);
    navigate("/entrar");
    window.location.reload();
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <HeaderContainer>
        <TopRow>
          <HamburgerButton
            type="button"
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </HamburgerButton>

          <LogoWrapper to="/">
            <img src={logoHeader} alt="Digital Store Logo" />
          </LogoWrapper>

          <SearchContainer onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Pesquisar produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <img src={lupaIcon} alt="Buscar" onClick={handleSearch} />
          </SearchContainer>

          <ActionContainer>
            <div className="desktop-auth">
              {token ? (
                <>
                  <span className="user-greeting">Olá, {userName}</span>
                  <button type="button" className="btn-logout" onClick={handleLogout}>
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/cadastrese" className="btn-register">Cadastre-se</NavLink>
                  <NavLink to="/entrar" className="btn-login">Entrar</NavLink>
                </>
              )}
            </div>

            <button
              type="button"
              className="mobile-search-btn"
              aria-label="Pesquisar"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
            >
              <img src={lupaIcon} alt="Buscar" />
            </button>

          <div className="cart-wrapper" onClick={() => setIsCartOpen(true)}>
          
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </div>

            <img src={miniCartIcon} alt="Carrinho" className="cart-icon" />
          </ActionContainer>
        </TopRow>

        {mobileSearchOpen && (
          <SearchContainer $mobileOpen onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Pesquisar produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
            <img src={lupaIcon} alt="Buscar" onClick={handleSearch} />
          </SearchContainer>
        )}

        <DesktopNavMenu>
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/produtos">Produtos</NavLink></li>
            <li><NavLink to="/categorias">Categorias</NavLink></li>
            <li><NavLink to="/meus-pedidos">Meus Pedidos</NavLink></li>
          </ul>
        </DesktopNavMenu>
      </HeaderContainer>
      <MobileDrawerBackdrop $open={menuOpen} onClick={closeMenu} />
      <MobileDrawer $open={menuOpen}>
        <div className="drawer-top">
          <div className="drawer-header">
            <span>Páginas</span>
            <button type="button" onClick={closeMenu} aria-label="Fechar menu">✕</button>
          </div>

          <ul>
            <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/produtos" onClick={closeMenu}>Produtos</NavLink></li>
            <li><NavLink to="/categorias" onClick={closeMenu}>Categorias</NavLink></li>
            <li><NavLink to="/meus-pedidos" onClick={closeMenu}>Meus Pedidos</NavLink></li>
          </ul>
        </div>

        <div className="drawer-footer">
          {token ? (
            <>
              <span className="user-greeting">Olá, {userName}</span>
              <button type="button" className="btn-logout-mobile" onClick={handleLogout}>
                Sair
              </button>
            </>
          ) : (
            <>
              <NavLink to="/entrar" className="btn-login-mobile" onClick={closeMenu}>
                Entrar
              </NavLink>
              <NavLink to="/cadastrese" className="btn-register-mobile" onClick={closeMenu}>
                Cadastre-se
              </NavLink>
            </>
          )}
        </div>
      </MobileDrawer>
    </>
  );
};

export default Header;

