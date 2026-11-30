import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { DogCard } from '../components/DogCard/DogCard';
import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import { SortOrderType } from '../types/SortOrder';
import './Dogs.css';

type DogsProps = {
  favoriteCount: number;
};

type DogDetailsProps = {
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

export const Dogs = ({ favoriteCount }: DogsProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get('sort') || SortOrderType.DEFAULT;
  const size = searchParams.get('size') || 'all';
  const dogList: Dog[] = dogs;

  const updateSearchParams = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set(name, value);
    setSearchParams(params);
  };

  const filteredDogs = dogList.filter((dog) => {
    const inputValue = dog.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const filterValue =
      size === 'all' ||
      (size === 'small' && dog.weightKg <= 5) ||
      (size === 'medium' && dog.weightKg > 5 && dog.weightKg <= 10) ||
      (size === 'large' && dog.weightKg > 10);

    return inputValue && filterValue;
  });

  const getSortedDogs = (list: Dog[]) => {
    switch (sortOrder) {
      case SortOrderType.NAME_ASC:
        return list.sort((a, b) => a.name.localeCompare(b.name, 'pl'));
      case SortOrderType.PRICE_ASC:
        return list.sort((a, b) => a.pricePln - b.pricePln);
      case SortOrderType.PRICE_DESC:
        return list.sort((a, b) => b.pricePln - a.pricePln);
      default:
        return list;
    }
  };

  const getDogsList = () => {
    if (filteredDogs.length === 0) {
      return <p>Nie znaleziono pasujących ras psów.</p>;
    }

    return (
      <ul className="dogs-list">
        {getSortedDogs(filteredDogs).map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section>
      <h1>Rasy psów</h1>
      <p>Poznaj rasy psów oraz ich najważniejsze cechy.</p>
      <p aria-live="polite">Ulubione rasy: {favoriteCount}</p>
      <div className="dogs-search">
        <label htmlFor="dog-search">Wyszukaj rasę</label>
        <input
          id="dog-search"
          type="search"
          placeholder="Wpisz nazwę rasy..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
      <div className="dogs-search">
        <label htmlFor="dog-sort">Sortuj rasy</label>
        <select
          id="dog-sort"
          value={sortOrder}
          onChange={(event) => updateSearchParams('sort', event.target.value)}
        >
          <option value={SortOrderType.DEFAULT}>Domyślnie</option>
          <option value={SortOrderType.NAME_ASC}>Nazwa A–Z</option>
          <option value={SortOrderType.PRICE_ASC}>Cena od najniższej</option>
          <option value={SortOrderType.PRICE_DESC}>Cena od najwyższej</option>
        </select>
      </div>
      <div className="dogs-search">
        <label htmlFor="dog-size">Wielkość psa</label>
        <select
          id="dog-size"
          value={size}
          onChange={(event) => updateSearchParams('size', event.target.value)}
        >
          <option value="all">Wszystkie</option>
          <option value="small">Małe (do 5 kg)</option>
          <option value="medium">Średnie (powyżej 5 do 10 kg)</option>
          <option value="large">Duże (powyżej 10 kg)</option>
        </select>
      </div>
      {getDogsList()}
    </section>
  );
};

export const DogDetails = ({ favoriteIds, onToggleFavorite }: DogDetailsProps) => {
  const { id } = useParams();
  const dog = dogs.find((dog) => dog.id === Number(id));

  if (!dog) {
    return (
      <section>
        <h1>Nie znaleziono rasy</h1>
        <p>Rasa o podanym identyfikatorze nie istnieje.</p>
        <Link to="/dogs">Wróć do listy ras</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{dog.name}</h1>
      <p>Waga: {dog.weightKg} kg</p>
      <p>Cena: {dog.pricePln} PLN</p>
      <p>{dog.description}</p>
      <button
        className="favorite-button"
        type="button"
        onClick={() => onToggleFavorite(dog.id)}
      >
        {favoriteIds.includes(dog.id) ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
      </button>
      <Link to="/dogs">Wróć do listy ras</Link>
    </section>
  );
};
