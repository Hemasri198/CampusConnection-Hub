// client/src/components/Navbar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5%;
  height: 70px;
  background-color: var(--card-background-color);
  box-shadow: 0 2px 4px var(--shadow-color);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Logo = styled(NavLink)`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const StyledNavLink = styled(NavLink)`
  color: var(--text-secondary-color);
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  position: relative;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: var(--primary-color);
    transition: width 0.3s ease;
  }

  &:hover, &.active {
    color: var(--primary-color);
  }

  &.active::after {
    width: 100%;
  }
`;

const CTAButton = styled(motion(NavLink))`
  background-color: var(--primary-color);
  color: var(--white-color);
  padding: 0.6rem 1.4rem;
  border-radius: 20px;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.3s ease;
`;

const Navbar = () => {
  return (
    <Nav>
      <Logo to="/">CampusConnect</Logo>
      <NavLinks>
        <StyledNavLink to="/">Home</StyledNavLink>
        <StyledNavLink to="/features">Features</StyledNavLink>
        <StyledNavLink to="/login">Login</StyledNavLink>
        <CTAButton
          to="/register"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Sign Up
        </CTAButton>
      </NavLinks>
    </Nav>
  );
};

export default Navbar;