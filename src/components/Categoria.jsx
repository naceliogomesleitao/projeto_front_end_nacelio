import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import styled from "styled-components";
import { getProducts } from "../services/api";

const PageWrapper = styled.section`
  padding: 40px 80px;
  background-color: var(--light-gray-3);
  font-family: 'Inter', sans-serif;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 16px;

  .results-count {
    font-size: 16px;
    color: var(--dark-gray-2);
    strong {
      font-weight: 700;
    }
  }
`;

const SortBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid var(--dark-gray-2);
  border-radius: 4px;
  padding: 0 16px;
  height: 50px;
  background-color: transparent;

  label {
    font-size: 16px;
    font-weight: 700;
    color: var(--dark-gray-2);
  }

  select {
    border: none;
    background: transparent;
    font-size: 16px;
    color: var(--dark-gray-2);
    outline: none;
    cursor: pointer;
  }
`;

const ContentLayout = styled.div`
  display: flex;
  gap: 28px;
  align-items: flex-start;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const FilterSidebar = styled.aside`
  width: 308px;
  background-color: var(--white);
  padding: 30px;
  border-radius: 4px;
  flex-shrink: 0;

  h4 {
    font-size: 16px;
    font-weight: 700;
    color: var(--dark-gray-2);
    margin: 0 0 20px 0;
  }

  hr {
    border: none;
    border-top: 1px solid var(--light-gray-2);
    margin-bottom: 20px;
  }

  @media (max-width: 900px) {
    width: 100%;
    box-sizing: border-box;
  }
`;

const FilterGroupBox = styled.div`
  margin-bottom: 20px;

  h5 {
    font-size: 14px;
    font-weight: 700;
    color: var(--dark-gray-2);
    margin: 0 0 12px 0;
  }

  label {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    color: var(--dark-gray-2);
    margin-bottom: 10px;
    cursor: pointer;

    input {
      width: 22px;
      height: 22px;
      accent-color: var(--primary);
      cursor: pointer;
    }
  }
`;

const ProductsGrid = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  width: 100%;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ProductCard = styled(Link)`
  display: flex;
  flex-direction: column;
  text-decoration: none;
  cursor: pointer;
`;

const ImageContainer = styled.div`
  position: relative;
  background-color: var(--white);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.03);
  margin-bottom: 16px;
  height: 290px;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

const DiscountBadge = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  background-color: #E7FF86;
  color: var(--dark-gray-2);
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 20px;
  text-transform: uppercase;
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  .category {
    font-size: 12px;
    font-weight: 700;
    color: var(--light-gray);
    text-transform: capitalize;
  }

  .title {
    font-size: 20px;
    font-weight: 400;
    color: var(--dark-gray-2);
    line-height: 26px;
    margin: 0;
  }

  .price-container {
    display: flex;
    gap: 10px;
    align-items: center;
    margin-top: 4px;
  }

  .old-price {
    font-size: 20px;
    color: var(--light-gray);
    text-decoration: line-through;
  }

  .current-price {
    font-size: 20px;
    font-weight: 700;
    color: var(--dark-gray);
  }
`;

const Categoria = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("relevantes");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [searchParams] = useSearchParams();

  const filterQuery = searchParams.get("filter") || "";

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        // Envia o termo da barra de pesquisa para a API (?match=...)
        const queryString = filterQuery ? `?match=${encodeURIComponent(filterQuery)}` : "";
        const response = await getProducts(queryString);
        const list = Array.isArray(response) ? response : (response.data || []);

        const formattedProducts = list.map((item) => {
          const finalPrice = Number(item.price_with_discount || item.price);
          const originalPrice = Number(item.price);
          const hasDiscount = item.price_with_discount && finalPrice < originalPrice;
          const discountPercent = hasDiscount
            ? `${Math.round(((originalPrice - finalPrice) / originalPrice) * 100)}% OFF`
            : null;

          const firstImage = Array.isArray(item.images) && item.images.length > 0
            ? item.images[0]
            : null;

          return {
            id: item.id,
            title: item.name,
            category: "Tênis",
            image: firstImage ? (firstImage.path || firstImage.content || "/product-thumb-5.jpeg") : "/product-thumb-5.jpeg",
            oldPrice: hasDiscount ? `R$ ${originalPrice.toFixed(2)}` : null,
            currentPrice: `R$ ${finalPrice.toFixed(2)}`,
            numericPrice: finalPrice,
            discount: discountPercent,
          };
        });

        setProducts(formattedProducts);
      } catch (error) {
        console.error("Erro ao listar produtos:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [filterQuery]);

  // Filtra por marca selecionada no checkbox
  const handleBrandToggle = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  // Aplica filtro local e ordenação
  const displayedProducts = products
    .filter((prod) => {
      if (selectedBrands.length === 0) return true;
      return selectedBrands.some((brand) =>
        prod.title.toLowerCase().includes(brand.toLowerCase())
      );
    })
    .sort((a, b) => {
      if (sortOrder === "menor-preco") return a.numericPrice - b.numericPrice;
      if (sortOrder === "maior-preco") return b.numericPrice - a.numericPrice;
      return 0;
    });

  return (
    <PageWrapper>
      <TopBar>
        <span className="results-count">
          <strong>Resultados{filterQuery ? ` para "${filterQuery}"` : ""}</strong> - {displayedProducts.length} produto(s)
        </span>

        <SortBox>
          <label htmlFor="sort">Ordenar por:</label>
          <select
            id="sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="relevantes">mais relevantes</option>
            <option value="menor-preco">menor preço</option>
            <option value="maior-preco">maior preço</option>
          </select>
        </SortBox>
      </TopBar>

      <ContentLayout>
        <FilterSidebar>
          <h4>Filtrar por</h4>
          <hr />

          <FilterGroupBox>
            <h5>Marca</h5>
            {["Nike", "Adidas", "K-Swiss", "Puma"].map((brand) => (
              <label key={brand}>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                />
                {brand}
              </label>
            ))}
          </FilterGroupBox>

          <FilterGroupBox>
            <h5>Categoria</h5>
            {["Esporte e lazer", "Casual", "Utilitário", "Corrida"].map((cat) => (
              <label key={cat}>
                <input type="checkbox" />
                {cat}
              </label>
            ))}
          </FilterGroupBox>

          <FilterGroupBox>
            <h5>Estado</h5>
            <label>
              <input type="radio" name="estado" defaultChecked />
              Novo
            </label>
            <label>
              <input type="radio" name="estado" />
              Usado
            </label>
          </FilterGroupBox>
        </FilterSidebar>

        {loading ? (
          <p>Carregando catálogo...</p>
        ) : displayedProducts.length === 0 ? (
          <p>Nenhum produto encontrado com esses filtros.</p>
        ) : (
          <ProductsGrid>
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} to={`/product/${product.id}`}>
                <ImageContainer>
                  {product.discount && <DiscountBadge>{product.discount}</DiscountBadge>}
                  <img src={product.image} alt={product.title} />
                </ImageContainer>

                <ProductInfo>
                  <span className="category">{product.category}</span>
                  <h4 className="title">{product.title}</h4>
                  <div className="price-container">
                    {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                    <span className="current-price">{product.currentPrice}</span>
                  </div>
                </ProductInfo>
              </ProductCard>
            ))}
          </ProductsGrid>
        )}
      </ContentLayout>
    </PageWrapper>
  );
};

export default Categoria;
