// client/src/pages/RegisterPage.js
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- Styled Components ---
const PageContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 70px);
  padding: 2rem;
`;

const FormWrapper = styled(motion.div)`
  width: 100%;
  max-width: 420px;
  background: var(--card-background-color);
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 5px 25px var(--shadow-color);
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 0.5rem;
  color: var(--text-color);
  font-size: 2rem;
`;

const Subtitle = styled.p`
  text-align: center;
  margin-bottom: 2.5rem;
  color: var(--text-secondary-color);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  padding: 0.9rem;
  margin-bottom: 1.2rem;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
  }
`;

const Button = styled(motion.button)`
  padding: 0.9rem;
  border: none;
  border-radius: 8px;
  background-color: var(--primary-color);
  color: var(--white-color);
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 0.5rem;
`;

const ToggleText = styled.p`
    text-align: center;
    margin-top: 1.5rem;
    color: var(--text-secondary-color);

    a {
        color: var(--primary-color);
        font-weight: 500;
        text-decoration: none;
        
        &:hover {
            text-decoration: underline;
        }
    }
`;

// --- React Component ---
const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Account created for ${formData.name}! (Simulated)`);
    console.log('User Data:', formData);
    // Later: history.push('/dashboard') or similar navigation
  };

  return (
    <PageContainer initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <FormWrapper layout>
        <Title>Create an Account</Title>
        <Subtitle>Join the #1 student collaboration hub</Subtitle>
        <Form onSubmit={handleSubmit}>
          <Input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
          <Input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
          <Input type="password" name="password" placeholder="Password (min 6 characters)" onChange={handleChange} required minLength="6" />
          <Button 
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Register
          </Button>
        </Form>
        <ToggleText>
            Already have an account? <Link to="/login">Log in here</Link>
        </ToggleText>
      </FormWrapper>
    </PageContainer>
  );
};

export default RegisterPage;