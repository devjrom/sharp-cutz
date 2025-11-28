import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Button from "../components/ui/Button";

export default function AboutPreview() {
  return (
    <section className="py-20">
      <MainLayout>
        
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="h-80 overflow-hidden">
            <img 
              src="public/Haircut.jpg" 
              alt="Haircut Image" 
              className="w-full h-full object-cover object-center rounded-lg "
            />
          </div>

          <div className="flex flex-col gap-7 items-center md:items-start">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-primary mb-2">About Us</h2>
              <div className="w-15 sm:w-18 md:w-23 h-1 bg-accent"></div>
            </div>

            <div className="flex flex-col gap-6 text-center md:text-left items-center md:items-start">
              <p className="text-base leading-relaxed text-gray-600 font-sans">
                At Sharp Cutz, we believe a good haircut can change how you feel. It's not just about the clippers &mdash; it's about confidence, self-care, and looking your best every day.
              </p>
              <Link to="/about">
                <Button variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

      </MainLayout>
    </section>
  )
}
