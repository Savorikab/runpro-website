import Image from "next/image";

export function TestimonialsSection() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <span className="uppercase text-sm font-semibold tracking-wider text-gray-600">customer stories</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          Satisfied Customers Across the Country
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Testimonial 1 */}
          <div className="relative overflow-hidden rounded-lg">
            <div className="h-80 relative">
              <Image
                src="https://images.unsplash.com/photo-1554341620-22fbfe9f467f?auto=format&fit=crop&q=80"
                alt="Delivery success story"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Delivered 9 Semi-Trucks within 24 hours for an expedited rush order
                </h3>
                <p className="text-sm">
                  Michael R., Operations Manager
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="relative overflow-hidden rounded-lg">
            <div className="h-80 relative">
              <Image
                src="https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&q=80"
                alt="Service success story"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  "Run Pro Group has been a game changer for our supply chain. Always on time and professional."
                </h3>
                <p className="text-sm">
                  Sarah T., Logistics Coordinator
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xl max-w-3xl mx-auto italic text-gray-600">
            "Reliable team and modern equipment. We trust them with our most critical loads."
            <span className="block mt-4 text-base font-bold">Emily S., Plant Supervisor</span>
          </p>
        </div>
      </div>
    </div>
  );
}
