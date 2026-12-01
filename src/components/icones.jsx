import { Link } from "react-router";
import styled from "styled-components";
import blusaIcon from "../assets/blusa.png";
import calcaIcon from "../assets/calca.png";
import boneIcon from "../assets/bone.png";
import foneIcon from "../assets/fone.png";
import tenisIcon from "../assets/tenis.png";

const CategoriesSection = styled.section`
  padding: 40px 80px;
  background-color: var(--light-gray-3);
  font-family: 'Inter', sans-serif;
  text-align: center;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 32px 20px;
  }
`;

const SectionTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: var(--dark-gray-2);
  margin: 0 0 32px 0;

  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 24px;
  }
`;

const IconsGrid = styled.div`
  display: flex;
  justify-content: center;
  gap: 48px;
  width: 100%;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 20px;
  }
`;

const CategoryItem = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  cursor: pointer;

  .icon-circle {
    width: 104px;
    height: 104px;
    background-color: var(--white);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.05);
    transition: transform 0.2s, box-shadow 0.2s;

    img {
      width: 44px;
      height: 44px;
      object-fit: contain;
    }

    @media (max-width: 768px) {
      width: 80px;
      height: 80px;

      img {
        width: 34px;
        height: 34px;
      }
    }
  }

  span {
    font-size: 14px;
    font-weight: 700;
    color: var(--dark-gray-2);
    transition: color 0.2s;
  }

  &:hover {
    .icon-circle {
      transform: translateY(-5px);
      box-shadow: 0px 8px 20px rgba(201, 32, 113, 0.15);
    }

    span {
      color: var(--primary);
    }
  }
`;

const Icones = () => {
  const categories = [
    { id: 1, name: "Camisetas", icon: blusaIcon, filter: "Camiseta" },
    { id: 2, name: "Calças", icon: calcaIcon, filter: "Calça" },
    { id: 3, name: "Bonés", icon: boneIcon, filter: "Boné" },
    { id: 4, name: "Headphones", icon: foneIcon, filter: "Headphone" },
    { id: 5, name: "Tênis", icon: tenisIcon, filter: "Tênis" },
  ];

  return (
    <CategoriesSection>
      <SectionTitle>Coleções em destaque</SectionTitle>

      <IconsGrid>
        {categories.map((category) => (
          <CategoryItem key={category.id} to={`/produtos?filter=${encodeURIComponent(category.filter)}`}>
            <div className="icon-circle">
              <img src={category.icon} alt={category.name} />
            </div>
            <span>{category.name}</span>
          </CategoryItem>
        ))}
      </IconsGrid>
    </CategoriesSection>
  );
};

export default Icones;
