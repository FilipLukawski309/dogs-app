import { Route, Routes } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Dogs } from './pages/Dogs';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dogs" element={<Dogs />} />
        <Route path="*" element={<h1>Nie znaleziono strony</h1>} />
      </Route>
    </Routes>
  );
};
