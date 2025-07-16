import Image from "next/image";

export function FeaturesSection() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-8">
              Fast turnarounds.<br />
              Quality service.<br />
              No compromises.
            </h2>

            <div className="space-y-10">
              <div className="flex gap-4">
                <div className="flex-shrink-0 text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Modern equipment</h3>
                  <p className="text-gray-600">
                    Our fleet of vehicles meets or exceeds industry standards, ensuring reliable and efficient transportation for your freight needs.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Responsive service</h3>
                  <p className="text-gray-600">
                    Same-day quotes. On-time shipping. Warranties that deliver what they promise — without weeks of wait time or surprise charges.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fast lead times</h3>
                  <p className="text-gray-600">
                    Hot Shot services delivered as quickly as needed. Semi-truck freight scheduled for optimal efficiency. For both expedited and standard shipping, quality delivery is our default.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="h-full w-full relative rounded-lg overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=format&fit=crop&q=80"
                alt="Logistics services"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
