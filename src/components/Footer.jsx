import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

export default function Footer() {
  return (
    <footer className="py-10 bg-gray-900 text-background mt-20">
      <MainLayout>
        <div className="flex flex-col gap-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="flex flex-col gap-4 md:border-r text-text-muted pr-4 place-content-center">
              <h1 className="font-bold text-xl md:text-2xl text-background">
                SHARP<span className="text-accent">CUTZ</span>
              </h1>
              <p className="text-sm leading-relaxed text-text-muted">
                At Sharp Cutz, we believe a good haircut can change how you feel.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold leading-normal">Our Store</h2>
              <div className="flex flex-col gap-2 text-text-muted">
                <Link to="/" className="hover:text-background transition">Home</Link>
                <Link to="/about" className="hover:text-background transition">About</Link>
                <Link to="/services" className="hover:text-background transition">Service</Link>
                <Link to="/gallery" className="hover:text-background transition">Gallery</Link>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold leading-normal">Further Links</h2>
              <div className="flex flex-col gap-2 text-text-muted">
                <p  className="hover:text-background transition">Terms & Condition</p>
                <p  className="hover:text-background transition">Disclaimer</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold leading-normal">Get In Touch</h2>
              <div className="flex flex-col gap-2 text-2xl text-background">
                <div className="flex items-center">
                  <ion-icon name="location"></ion-icon>
                  <span className="ml-2 text-sm leading-tight text-text-muted">
                    123 Barber St, Hairtown, HT 45678
                  </span>
                </div>
                <div className="flex items-center">
                  <ion-icon name="call"></ion-icon>
                  <span className="ml-2 text-sm leading-tight text-text-muted">
                    +1 (234) 567-8901
                  </span>
                </div>
                <div className="flex items-center">
                  <ion-icon name="mail"></ion-icon>
                  <span className="ml-2 text-sm leading-tight text-text-muted">
                    support@site.com
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t pt-6 text-center text-sm text-text-muted flex justify-center items-center">
            <p>Copyright &copy; {new Date().getFullYear()} Sharp Cutz. All rights reserved.</p>
          </div>
        </div>
      </MainLayout>
    </footer>
  );
}
