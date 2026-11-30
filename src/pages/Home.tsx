import { Link } from 'react-router';

export const Home = () => {
  return (
    <section>
      <h1>Poznaj rasy psów</h1>
      <p>Znajdziesz tu informacje o rasach psów, ich wadze i orientacyjnej cenie zakupu.</p>
      <Link to="/dogs">Przejdź do ras psów</Link>
    </section>
  );
};
