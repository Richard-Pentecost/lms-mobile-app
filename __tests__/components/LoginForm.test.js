import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import LoginForm from '../../components/LoginForm';
import { renderWithProviders } from '../../test-utils/test-redux-store';

describe('LoginForm', () => {
  const mockFn = jest.fn();

  beforeEach(() => {
    jest.useRealTimers();
    renderWithProviders(<LoginForm loginUser={mockFn} />);
  });

  afterEach(() => {
    jest.useFakeTimers();
  });

  it('should render the heading, the input boxes and the button', () => {
    expect(screen.getByText('Login')).toBeTruthy();
    expect(screen.getByTestId('email')).toBeTruthy();
    expect(screen.getByTestId('password')).toBeTruthy();
    expect(screen.getByTestId('submit')).toBeTruthy();
  });

  it('should render required error messages if the password and email fields do not have value', async () => {
    await act(() => {
      fireEvent.press(screen.getByTestId('submit'));
    });

    expect(screen.getByText('Email is required')).toBeTruthy();
    expect(screen.getByText('Password is required')).toBeTruthy();
    expect(mockFn).not.toHaveBeenCalled();
  });

  it('should render invalid email error if the email inputted is not a valid email address', async () => {
    const emailInput = screen.getByTestId('email');
    const passwordInput = screen.getByTestId('password');

    fireEvent.changeText(emailInput, 'invalidEmail');
    fireEvent.changeText(passwordInput, 'password');

    await act(async () => {
      fireEvent.press(screen.getByTestId('submit'));
    });

    await waitFor(() => {
      expect(screen.getByText('Invalid email address')).toBeTruthy();
    });
    expect(screen.queryByText('Email is required')).toBeFalsy();
    expect(screen.queryByText('Password is required')).toBeFalsy();
    expect(mockFn).not.toHaveBeenCalled();
  });

  it('should call the loginUser function with the email and password if there are no validation errors', async () => {
    const emailInput = screen.getByTestId('email');
    const passwordInput = screen.getByTestId('password');

    fireEvent.changeText(emailInput, 'valid@email.com');
    fireEvent.changeText(passwordInput, 'password');

    await act(async () => {
      fireEvent.press(screen.getByTestId('submit'));
    });

    await waitFor(() => {
      expect(mockFn).toHaveBeenCalledWith({
        email: 'valid@email.com',
        password: 'password',
      });
    });
  });
});
