import { useState } from 'react';
import { DogCard } from '../components/DogCard/DogCard';
import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import { SortOrderType } from '../types/SortOrder';
import './Dogs.css';

export const Dogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrderType>(SortOrderType.DEFAULT);
  const dogList: Dog[] = dogs;

  const filteredDogs = dogList.filter((dog) =>
    dog.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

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
          onChange={(event) => setSortOrder(event.target.value as SortOrderType)}
        >
          <option value={SortOrderType.DEFAULT}>Domyślnie</option>
          <option value={SortOrderType.NAME_ASC}>Nazwa A–Z</option>
          <option value={SortOrderType.PRICE_ASC}>Cena od najniższej</option>
          <option value={SortOrderType.PRICE_DESC}>Cena od najwyższej</option>
        </select>
      </div>
      {getDogsList()}
    </section>
  );
};
