import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import MainLayout from "../layouts/MainLayout";
import AboutPreview from "../components/AboutPreview";
import ServicesPreview from "../components/ServicesPreview";

export default function Home() {

  return (
    <>
      <section className="h-screen py-20 bg-[url('/home-background.jpg')] bg-cover bg-top-right relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-gray-900 to-transparent"></div>
        <MainLayout>

          {/* ----- HERO SECTION ----- */}
          <div className="relative text-background flex flex-col gap-10">
            <div className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              <h1 className="text-accent-600">YOUR LOOK</h1>
              <h1>OUR CRAFT</h1>
            </div>

            <Link to="/dashboard"><div className="w-20 h-1 bg-white"></div></Link>

            <p className="text-sm md:text-base leading-relaxed text-text-muted">We don't just cut hair &mdash; We boost confidence.</p>

            <div className="flex gap-4">
              <Button>
                <Link to="/book">Book Appointment</Link>
              </Button>
              <Button variant="secondary">
                <Link to="/services">View Services</Link>
              </Button>
            </div>

            <div className="flex flex-col gap-6 mt-6 text-2xl text-background">
              <div className="flex gap-3 items-center">
                <ion-icon name="time"></ion-icon>
                <div className="flex flex-col leading-tight text-sm text-text-muted">
                  <span>Monday - Saturday</span>
                  <span>9:00 am - 10:00 pm</span>
                </div>
              </div>

              <div className="flex gap-3 items-center">
                <ion-icon name="location"></ion-icon>
                <span className="text-sm text-text-muted leading-tight">
                  123 Barber St, Hairtown, HT 45678
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <ion-icon name="call"></ion-icon>
                <span className="text-sm text-text-muted leading-tight">
                  +1 (234) 567-8901
                </span>
              </div>
            </div>
          </div>
        </MainLayout>
      </section>

      <AboutPreview />
      <ServicesPreview />
    </>
  );
}
