import { render, screen } from '@testing-library/react';
import App from './App';

test('renders RingDose brand', () => {
  render(<App />);
  const brands = screen.getAllByText(/RingDose/i);
  expect(brands.length).toBeGreaterThan(0);
});
