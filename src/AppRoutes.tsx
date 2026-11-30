import { useState } from 'react';
import { Route, Routes } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Dogs, DogDetails } from './pages/Dogs';

export const AppRoutes = () => {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  };

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dogs" element={<Dogs favoriteCount={favoriteIds.length} />} />
        <Route
          path="dogs/:id"
          element={<DogDetails favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />}
        />
        <Route path="*" element={<h1>Nie znaleziono strony</h1>} />
      </Route>
    </Routes>
  );
};
