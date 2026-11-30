import { useState } from 'react';
import { DogCard } from '../components/DogCard/DogCard';
import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import './Dogs.css';

export const Dogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const dogList: Dog[] = dogs;

  const filteredDogs = dogList.filter((dog) =>
    dog.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const getDogsList = () => {
    if (filteredDogs.length === 0) {
      return <p>Nie znaleziono pasujących ras psów.</p>;
    }

    return (
      <ul className="dogs-list">
        {filteredDogs.map((dog) => (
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
      {getDogsList()}
    </section>
  );
};
