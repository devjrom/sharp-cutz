import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Button from "./ui/Button";


const services = [
  { name: "Classic Haircut", price: "2000", duration: "30mins", imgSrc: "/Classic haircut 1.jpg", },
  { name: "Haircut + Beard Trim", price: "3000", duration: "45mins", imgSrc: "/Haircut + Beard 2.jpg", },
  { name: "Beard Trim Only", price: "1000", duration: "15mins", imgSrc: "/Beard 2.jpg", },
  { name: "Kids Haircut", price: "1500", duration: "25mins", imgSrc: "/Kid haircut 1.jpg", },
];

export default function ServiceCard() {
  return (
    <MainLayout>
      
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 justify-center">
        {services.map((s) => (
          <div 
            key={s.name}
            className="bg-white max-w-80 p-5 shadow-md hover:-translate-y-2.5 transition-all duration-300 rounded-2xl flex flex-col justify-center"
          >
            <div className="h-75 mb-3">
              <img src={s.imgSrc} alt={s.name} className="w-full h-full rounded-lg object-top object-cover" />
            </div>
            <div className="font-sans flex flex-col items-center">
              <h2 className="text-xl tracking-tight font-medium text-gray-700">{s.name}</h2>
              <p className="text-text-muted flex items-center gap-0.5"><ion-icon name="time"></ion-icon> <small>{s.duration}</small></p>
              <hr className="text-text-muted mb-3" />
              
              <p className="mb-1 font-sans text-accent-600 font-medium">₦{s.price}</p>
              <Link to="/book">
                <Button variant="outline">Book Now</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

    </MainLayout>
  );
}