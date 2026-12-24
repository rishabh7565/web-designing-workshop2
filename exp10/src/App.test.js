import { test, expect } from 'vitest';
import { createElement } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

test('shows the welcome message', () => {
  render(createElement(App));
  fireEvent.click(screen.getByRole('button', { name: 'Welcome Message' }));
  expect(screen.getByText('Welcome to Student Management REST API')).toBeTruthy();
});
