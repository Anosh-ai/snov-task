import { Link } from 'react-router-dom';
import RegisterForm from '../components/forms/RegisterForm';

const ACCENT = '#D7FF00';

const RegisterPage = () => {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <RegisterForm />
      <p className="mt-auto border-t border-white/10 pt-8 text-center text-sm text-white/65">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold hover:underline"
          style={{ color: ACCENT }}
        >
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;