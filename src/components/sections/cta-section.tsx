import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function CtaSection() {
  return (
    <div className="py-16 bg-blue-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          Don't wonder what's next. Let's build it.
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <Link href="/quote">
            <Button className="bg-white hover:bg-gray-100 text-blue-600 text-lg px-8 py-6">
              GET A QUOTE
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6">
              CONTACT SALES
            </Button>
          </Link>
        </div>

        <div className="relative h-64 md:h-96 max-w-4xl mx-auto">
          <Image
            src="https://images.unsplash.com/photo-1585807515950-bc46d934c28b?auto=format&fit=crop&q=80"
            alt="Truck illustration"
            fill
            style={{ objectFit: "contain" }}
          />
          <div className="absolute top-0 left-1/4 -translate-y-1/2">
            <span className="inline-block bg-blue-600 py-2 px-4 rounded-full text-white font-bold border border-white">30ft</span>
          </div>
          <div className="absolute left-0 top-1/2">
            <span className="inline-block bg-blue-600 py-2 px-4 rounded-full text-white font-bold border border-white">12ft</span>
          </div>
        </div>
      </div>
    </div>
  );
}
