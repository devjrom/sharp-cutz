import MainLayout from "../layouts/MainLayout";

export default function Gallery() {
  return (
    <section className="py-20">
      <MainLayout>

        <div className="text-4xl font-semibold flex justify-center">
          <p>Gallery Page coming soon...</p>
        </div>

        <div className="flex justify-center space-x-1 mt-10">
          <div className="w-6 h-6 rounded-full bg-gray-600 animate-bounce"></div>
          <div className="w-6 h-6 rounded-full bg-gray-600 animate-bounce [animation-delay:-0.2s]"></div>
          <div className="w-6 h-6 rounded-full bg-gray-600 animate-bounce [animation-delay:-0.4s]"></div>
        </div>

      </MainLayout>
    </section>
  )
}
