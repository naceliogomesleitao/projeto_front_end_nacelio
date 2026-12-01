import { useState } from "react";
import { Link, useNavigate } from "react-router";
import styled from "styled-components";
import { registerUser } from "../services/api";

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
  max-width: 520px;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0px 8px 24px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 18px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: var(--dark-gray);
    margin: 0;
  }

  p.subtitle {
    font-size: 15px;
    color: var(--dark-gray-2);
    margin: 0 0 8px 0;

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

const FeedbackMessage = styled.div`
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  background-color: ${(props) => (props.$error ? "#FFE5EA" : "#E6F9ED")};
  color: ${(props) => (props.$error ? "#EE4266" : "#28A745")};
`;

const RegisterPage = () => {
  const [firstname, setFirstname] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setLoading(true);
    try {
      await registerUser({ firstname, surname, email, password, confirmPassword });
      setSuccess("Conta criada com sucesso! Redirecionando para o login...");
      setTimeout(() => navigate("/entrar"), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <FormCard onSubmit={handleSubmit}>
        <h2>Crie sua conta</h2>
        <p className="subtitle">
          Já possui uma conta? Entre <Link to="/entrar">aqui</Link>.
        </p>

        {error && <FeedbackMessage $error>{error}</FeedbackMessage>}
        {success && <FeedbackMessage>{success}</FeedbackMessage>}

        <FieldGroup>
          <label>Nome *</label>
          <input
            type="text"
            placeholder="Insira seu nome"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <label>Sobrenome *</label>
          <input
            type="text"
            placeholder="Insira seu sobrenome"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <label>E-mail *</label>
          <input
            type="email"
            placeholder="Insira seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <label>Senha *</label>
          <input
            type="password"
            placeholder="Crie uma senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <label>Confirmar Senha *</label>
          <input
            type="password"
            placeholder="Repita sua senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </FieldGroup>

        <SubmitButton type="submit" disabled={loading}>
          {loading ? "Criando conta..." : "Criar Conta"}
        </SubmitButton>
      </FormCard>
    </AuthWrapper>
  );
};

export default RegisterPage;
