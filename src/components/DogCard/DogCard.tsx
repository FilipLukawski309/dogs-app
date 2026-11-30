import { Link } from 'react-router';
import type { Dog } from '../../types/Dog';
import './DogCard.css';

type DogCardProps = {
  dog: Dog;
};

export const DogCard = ({ dog }: DogCardProps) => {
  return (
    <article className="dog-card">
      <h2>{dog.name}</h2>
      <p>Waga: {dog.weightKg} kg</p>
      <p>Cena: {dog.pricePln} PLN</p>
      <p>{dog.description}</p>
      <Link to={`/dogs/${dog.id}`}>Zobacz szczegóły</Link>
    </article>
  );
};
