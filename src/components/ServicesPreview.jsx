import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Button from "./ui/Button";

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-background">
      <MainLayout>
        
        <div className="mb-10 flex flex-col justify-center items-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-primary mb-2">Our Services</h2>
          <div className="w-15 sm:w-18 md:w-23 h-1 bg-accent"></div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <div className="relative group overflow-hidden rounded-2xl w-80 h-90">
            <img 
              src="/Buzzcut.jpg" 
              alt="Service1" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center">
              <Link to="/services">
                <Button variant="secondary">Read More</Button>
              </Link>
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-2xl w-80 h-90">
            <img 
              src="/Carving.jpg" 
              alt="Service2"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center">
              <Link to="/services">
                <Button variant="secondary">Read More</Button>
              </Link>
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-2xl w-80 h-90">
            <img 
              src="/Haircut.jpg" 
              alt="Service1" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center">
              <Link to="/services">
                <Button variant="secondary">Read More</Button>
              </Link>
            </div>
          </div>
        </div>

      </MainLayout>
    </section>
  );
}
