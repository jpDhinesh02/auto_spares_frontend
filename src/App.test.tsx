import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { AuthProvider } from './services/context/auth-provider';

test('renders storefront heading', () => {
  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );
  const headingElement = screen.getByText(/RoadReady Spares/i);
  expect(headingElement).toBeInTheDocument();
});
