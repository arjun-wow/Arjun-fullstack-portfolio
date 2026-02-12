import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import styled from 'styled-components';
import { COLORS, navLinks } from '../utils/constants';

const AppWrapper = styled.div`
  font-family: sans-serif;
  background-color: ${COLORS.background};
  min-height: 100vh;
`;

const Nav = styled.nav`
  background-color: ${COLORS.surface};
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 1.5rem;
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: ${COLORS.textSecondary};
  font-weight: bold;
  padding: 0.5rem;
  &.active {
    color: ${COLORS.accent};
    border-bottom: 2px solid ${COLORS.accent};
  }
`;

const Layout = () => {
  return (
    <AppWrapper>
      <Nav>
        {navLinks.map(({ path, label }) => (
          <StyledNavLink key={path} to={path}>
            {label}
          </StyledNavLink>
        ))}
      </Nav>
      <main>
        <Outlet />
      </main>
    </AppWrapper>
  );
};
export default Layout;