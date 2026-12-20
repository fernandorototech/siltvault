// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders siltvault title', () => {
    render(<App />);
    const titleElement = screen.getByText(/siltvault/i);
    expect(titleElement).toBeInTheDocument();
});
