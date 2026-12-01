import { useState, useEffect } from "react";
import { Link } from "react-router";
import styled from "styled-components";
import { getProducts } from "../services/api";

const ProductsSection = styled.section`
  padding: 30px 80px;
  background-color: var(--light-gray-3); /* #F5F5F5 */
  font-family: 'Inter', sans-serif;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;

  h3 {
    font-size: 24px;
    font-weight: 700;
    color: var(--dark-gray-2); /* #474747 */
  }

  a {
    font-size: 16px;
    color: var(--primary); /* #C92071 */
    text-decoration: none;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 8px;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 4 colunas */
  gap: 24px;
  width: 100%;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr); /* 2 colunas em tablets */
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr; /* 1 coluna no mobile */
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
  height: 320px;

  img {
    max-width: 100%;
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
    color: var(--light-gray); /* #8F8F8F */
    text-transform: capitalize;
  }

  .title {
    font-size: 24px;
    font-weight: 400;
    color: var(--dark-gray-2);
    line-height: 28px;
  }

  .price-container {
    display: flex;
    gap: 10px;
    align-items: center;
    margin-top: 4px;
  }

  .old-price {
    font-size: 24px;
    color: var(--light-gray);
    text-decoration: line-through;
  }

  .current-price {
    font-size: 24px;
    font-weight: 700;
    color: var(--dark-gray); /* #1F1F1F */
  }
`;

const Ofertas = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        // Busca até 8 produtos para a seção "Produtos em alta"
        const response = await getProducts("?limit=8");
        const list = Array.isArray(response) ? response : (response.data || []);

        const formattedProducts = list.slice(0, 8).map((item) => {
          const hasDiscount = item.price_with_discount && item.price_with_discount < item.price;
          const discountPercent = hasDiscount
            ? `${Math.round(((item.price - item.price_with_discount) / item.price) * 100)}% OFF`
            : null;

          const firstImage = Array.isArray(item.images) && item.images.length > 0 
            ? item.images[0] 
            : null;

          return {
            id: item.id,
            title: item.name,
            category: "Tênis",
            image: firstImage ? (firstImage.path || firstImage.content || "/product-thumb-5.jpeg") : "/product-thumb-5.jpeg",
            oldPrice: hasDiscount ? `R$ ${item.price}` : null,
            currentPrice: `R$ ${item.price_with_discount || item.price}`,
            discount: discountPercent,
          };
        });

        setProducts(formattedProducts);
      } catch (error) {
        console.error("Erro ao carregar produtos em alta:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return (
      <ProductsSection>
        <p>Carregando produtos em alta...</p>
      </ProductsSection>
    );
  }

  return (
    <ProductsSection>
      <SectionHeader>
        <h3>Produtos em alta</h3>
        <Link to="/produtos">Ver todos &rarr;</Link>
      </SectionHeader>

      <ProductsGrid>
        {products.map((product) => (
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
    </ProductsSection>
  );
};

export default Ofertas;
