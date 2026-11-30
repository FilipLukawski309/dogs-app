import { DogCard } from '../components/DogCard/DogCard';
import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import './Dogs.css';

export const Dogs = () => {
  const dogList: Dog[] = dogs;

  return (
    <section>
      <h1>Rasy psów</h1>
      <p>Poznaj rasy psów oraz ich najważniejsze cechy.</p>
      <ul className="dogs-list">
        {dogList.map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    </section>
  );
};
