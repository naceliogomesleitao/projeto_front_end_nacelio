import { useState, useEffect } from "react";
import { Link } from "react-router";
import styled from "styled-components";
import { getCategories } from "../services/api";

const PageWrapper = styled.section`
  padding: 50px 80px;
  background-color: var(--light-gray-3);
  font-family: 'Inter', sans-serif;
  min-height: 60vh;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: var(--dark-gray-2);
    margin-bottom: 30px;
  }

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled(Link)`
  background-color: var(--white);
  border-radius: 8px;
  padding: 32px 24px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s ease, border-color 0.2s ease;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--primary);
  }

  .icon-circle {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background-color: var(--light-gray-3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
  }

  h3 {
    font-size: 20px;
    font-weight: 700;
    color: var(--dark-gray-2);
    margin: 0;
  }

  span {
    font-size: 14px;
    color: var(--primary);
    font-weight: 500;
  }
`;

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await getCategories();
        const list = Array.isArray(response) ? response : (response.data || []);
        setCategories(list);
      } catch (error) {
        console.error("Erro ao carregar categorias:", error);
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  return (
    <PageWrapper>
      <h2>Navegue por Categorias</h2>

      {loading ? (
        <p>Carregando categorias...</p>
      ) : categories.length === 0 ? (
        <p>Nenhuma categoria cadastrada no banco de dados ainda.</p>
      ) : (
        <CategoriesGrid>
          {categories.map((cat) => (
            <CategoryCard key={cat.id} to={`/produtos?filter=${encodeURIComponent(cat.name)}`}>
              <div className="icon-circle">👟</div>
              <h3>{cat.name}</h3>
              <span>Ver produtos &rarr;</span>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      )}
    </PageWrapper>
  );
};

export default CategoriesPage;
