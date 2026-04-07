import { Outlet } from 'react-router-dom';
import withAuth from '../hoc/withAuth';

const DashboardLayout = () => {
  return (
    <main className="min-h-screen bg-secondary-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Outlet />
      </div>
    </main>
  );
};

export default withAuth(DashboardLayout);