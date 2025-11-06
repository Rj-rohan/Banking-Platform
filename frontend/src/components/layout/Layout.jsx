import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div className="d-flex min-vh-100">
      <Sidebar />
      <main className="main-content flex-fill">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
