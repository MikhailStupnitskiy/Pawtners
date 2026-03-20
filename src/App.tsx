import PetCard from "./components/PetCard";
import "./App.css";

const pets = [
  {
    id: 1,
    name: "Charlie",
    breed: "Corgi",
    age: "2 years",
    location: "Amsterdam",
    image: "https://images.unsplash.com/photo-1558788353-f76d92427f16",
  },
  {
    id: 2,
    name: "Luna",
    breed: "Golden Retriever",
    age: "3 years",
    location: "Utrecht",
    image: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
  },
];

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Pawtners</h1>
        <button className="profile-btn">Profile</button>
      </header>

      <input className="search" placeholder="Search pets or location..." />

      <div className="grid">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}