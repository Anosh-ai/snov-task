import { Link } from 'react-router-dom';
import LoginForm from '../components/forms/LoginForm';

const ACCENT = '#D7FF00';

const LoginPage = () => {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <LoginForm />
      <p className="mt-auto border-t border-white/10 pt-8 text-center text-sm text-white/65">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold hover:underline"
          style={{ color: ACCENT }}
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
