import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the home page in Portuguese by default', async () => {
  window.history.pushState({}, '', '/pt');
  render(<App />);
  expect(await screen.findByRole('heading', { level: 1, name: /africa builds/i })).toBeInTheDocument();
  expect(screen.getAllByText('Pedir orçamento').length).toBeGreaterThan(0);
  expect(document.documentElement.lang).toBe('pt');
});

test('switches copy to English under /en', async () => {
  window.history.pushState({}, '', '/en');
  render(<App />);
  expect((await screen.findAllByText('Request a quote')).length).toBeGreaterThan(0);
});

test('unknown routes show the 404 page', async () => {
  window.history.pushState({}, '', '/pt/nao-existe');
  render(<App />);
  expect(await screen.findByText('Esta página não existe.')).toBeInTheDocument();
});
