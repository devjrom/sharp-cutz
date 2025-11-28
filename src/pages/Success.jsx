import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import MainLayout from "../layouts/MainLayout";

export default function Success() {
  return (
    <section className="py-20 bg-background flex justify-center items-center min-h-screen">
      <MainLayout>
        <div className="bg-white py-6 px-8 w-3xl rounded-md max-w-md shadow-md flex flex-col gap-8 justify-center items-center">
          <div className="w-30">
            <img 
              src="/Icons/check.png" 
              alt="checkmark" 
              className="w-full h-full object-contain"
            />
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-medium tracking-tight leading-normal mb-1">Appointment Confirmed!</h2>
            <p className="text-xs text-gray-600">We'll be expecting you at the right time.</p>
          </div>

          <Link to="/">
            <Button variant="outline">Return to Homepage</Button>
          </Link>
        </div>
      </MainLayout>
    </section>
  );
}
