import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AirSwift title', () => {
  render(<App />);
  const title = screen.getByText(/AirSwift/i);
  expect(title).toBeInTheDocument();
});
