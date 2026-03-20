// src/components/PetCard.tsx
import { Heart, MessageCircle, MapPin } from "lucide-react";
import "./PetCard.css";

// Типизация объекта питомца
export interface Pet {
  name: string;
  age: string | number;
  breed: string;
  location: string;
  image: string;
}

// Типизация props компонента
interface PetCardProps {
  pet: Pet;
}

export default function PetCard({ pet }: PetCardProps) {
  return (
    <div className="card">
      <img src={pet.image} alt={pet.name} className="card-image" />

      <div className="card-content">
        <div className="card-header">
          <h2>{pet.name}</h2>
          <span>{pet.age}</span>
        </div>

        <p className="breed">{pet.breed}</p>

        <div className="location">
          <MapPin size={16} />
          {pet.location}
        </div>

        <div className="actions">
          <button className="btn">
            <Heart size={16} /> Like
          </button>
          <button className="btn">
            <MessageCircle size={16} /> Chat
          </button>
        </div>
      </div>
    </div>
  );
}