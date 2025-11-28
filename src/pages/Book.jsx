import BookingForm from "../components/BookingForm";
import Button from "../components/ui/Button";
import MainLayout from "../layouts/MainLayout";

export default function Book() {
  return (
    <section className="py-15 bg-background min-h-screen flex items-center">
      <MainLayout>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl items-center">
          <div className="">
            <h1 className="text-2xl md:text-3xl font-bold mb-4">Book an Appointment</h1>
            <p className="text-gray-600 mb-6">
              Schedule your visit to Sharp Cutz Barber Shop with ease. Choose your preferred service, date, and time, and let us take care of the rest.
            </p>

            <div className="flex flex-col gap-6 mt-6 text-2xl text-accent-600">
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

            <div className="mt-10">
              <h2 className="mb-5">Follow us</h2>
              <div className="flex gap-4 text-3xl text-accent-600">
                <div className="bg-white p-3 rounded-md flex justify-center items-center shadow-md"><ion-icon name="logo-facebook"></ion-icon></div>
                <div className="bg-white p-3 rounded-md flex justify-center items-center shadow-md"><ion-icon name="logo-instagram"></ion-icon></div>
                <div className="bg-white p-3 rounded-md flex justify-center items-center shadow-md"><ion-icon name="logo-twitter"></ion-icon></div>
                <div className="bg-white p-3 rounded-md flex justify-center items-center shadow-md"><ion-icon name="logo-tiktok"></ion-icon></div>
                <div className="bg-white p-3 rounded-md flex justify-center items-center shadow-md"><ion-icon name="logo-whatsapp"></ion-icon></div>
              </div>
            </div>
          </div>

          <BookingForm />
        </div>

      </MainLayout>   
    </section>
  );
}
