import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function CdlSection() {
  return (
    <div className="py-16 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8">
          <div className="text-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="text-xl font-bold uppercase">CDL School Training</h2>
        </div>

        <h3 className="text-4xl font-bold mb-8">Launch Your Trucking Career</h3>

        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/2">
            <p className="text-lg mb-6">
              Professional training programs to help launch careers in the trucking industry. Our school features certified instructors, modern training vehicles, and a hands-on approach to ensure students gain the skills and confidence needed to obtain their Commercial Driver's License.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Certified Instructors</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Modern Training Vehicles</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Hands-on Training</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Job Placement Assistance</span>
              </div>
            </div>

            <Link href="/cdl-school">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                EXPLORE
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </Link>
          </div>

          <div className="md:w-1/2">
            <div className="h-96 relative rounded-lg overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=format&fit=crop&q=80"
                alt="CDL Training"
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
