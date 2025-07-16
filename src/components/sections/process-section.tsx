import { Card, CardContent } from "@/components/ui/card";

export function ProcessSection() {
  return (
    <div className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How We Work
          </h2>
          <p className="text-lg text-gray-600">
            Run Pro Group follows a systematic four-step process to ensure quality service delivery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Request & Consultation</h3>
              <p className="text-gray-600">
                Our team reviews every detail of your freight needs to offer the best logistics solution. This initial consultation ensures that all requirements are understood and addressed.
              </p>
            </CardContent>
          </Card>

          {/* Step 2 */}
          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Custom Quote</h3>
              <p className="text-gray-600">
                A transparent, competitive quote is prepared and tailored to cargo type, route, and timeline. We provide detailed pricing information without hidden fees.
              </p>
            </CardContent>
          </Card>

          {/* Step 3 */}
          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Dispatch & Tracking</h3>
              <p className="text-gray-600">
                Shipments are scheduled and tracked in real-time for full visibility and peace of mind. You receive updates throughout the transportation process.
              </p>
            </CardContent>
          </Card>

          {/* Step 4 */}
          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-2">On-Time Delivery</h3>
              <p className="text-gray-600">
                Safe and timely delivery keeps your business running without delays. We prioritize punctuality and cargo safety throughout the delivery process.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
