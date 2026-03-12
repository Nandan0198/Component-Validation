import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Login from './Login';

// Mock the fetch API
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ success: true, message: 'Login successful' }),
  })
) as jest.Mock;

describe('Login Component', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  test('login button click', async () => {
    render(<Login />);
    
    // Find elements
    const usernameInput = screen.getByPlaceholderText("Enter 'admin'");
    const passwordInput = screen.getByPlaceholderText("Enter 'password'");
    const loginButton = screen.getByText('Login');

    // Simulate user typing
    fireEvent.change(usernameInput, { target: { value: 'admin' } });
    fireEvent.change(passwordInput, { target: { value: 'password' } });

    // Simulate button click
    fireEvent.click(loginButton);

    // Verify loading state
    expect(screen.getByText('Logging in...')).toBeInTheDocument();

    // Wait for success message
    await waitFor(() => {
      expect(screen.getByText('Login successful')).toBeInTheDocument();
    });

    // Verify API was called
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('/api/login', expect.any(Object));
    
    console.log("Login button clicked successfully");
    console.log("Test Passed");
  });
});
