
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import styled from "styled-components";
import { loginUser } from "../services/api";

const AuthWrapper = styled.section`
  min-height: 75vh;
  background: linear-gradient(180deg, #B5B6F2 0%, #EFEFFF 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  font-family: 'Inter', sans-serif;
`;

const FormCard = styled.form`
  background-color: var(--white);
  width: 100%;
  max-width: 480px;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0px 8px 24px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 20px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: var(--dark-gray);
    margin: 0;
  }

  p.subtitle {
    font-size: 15px;
    color: var(--dark-gray-2);
    margin: 0;

    a {
      color: var(--dark-gray);
      font-weight: 600;
      text-decoration: underline;
    }
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 13px;
    font-weight: 700;
    color: var(--dark-gray-2);
  }

  input {
    height: 48px;
    padding: 0 16px;
    background-color: var(--light-gray-3);
    border: 1px solid transparent;
    border-radius: 8px;
    font-size: 15px;
    color: var(--dark-gray);
    outline: none;

    &:focus {
      border-color: var(--primary);
      background-color: var(--white);
    }
  }
`;

const SubmitButton = styled.button`
  height: 48px;
  background-color: var(--primary);
  color: var(--white);
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 8px;
  transition: background 0.2s;

  &:hover {
    background-color: var(--tertiary);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const ErrorBox = styled.div`
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  background-color: #FFE5EA;
  color: #EE4266;
`;

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser({ email, password });
      // Salva o token JWT e o e-mail no navegador
      localStorage.setItem("dripstore_token", data.token);
      localStorage.setItem("dripstore_user", email);
      
      // Redireciona para a Home e recarrega o estado do Header
      navigate("/");
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <FormCard onSubmit={handleLogin}>
        <h2>Acesse sua conta</h2>
        <p className="subtitle">
          Novo cliente? Então registre-se <Link to="/cadastrese">aqui</Link>.
        </p>

        {error && <ErrorBox>{error}</ErrorBox>}

        <FieldGroup>
          <label>Login *</label>
          <input
            type="email"
            placeholder="Insira seu login ou email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <label>Senha *</label>
          <input
            type="password"
            placeholder="Insira sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FieldGroup>

        <SubmitButton type="submit" disabled={loading}>
          {loading ? "Entrando..." : "Acessar Conta"}
        </SubmitButton>
      </FormCard>
    </AuthWrapper>
  );
};

export default LoginPage;
