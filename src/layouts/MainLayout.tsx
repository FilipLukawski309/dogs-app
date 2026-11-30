import { Outlet } from 'react-router';
import { TopNav } from '../components/TopNav/TopNav';

export const MainLayout = () => {
  return (
    <>
      <TopNav />
      <main>
        <Outlet />
      </main>
    </>
  );
};
