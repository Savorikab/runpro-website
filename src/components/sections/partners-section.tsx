import Link from "next/link";
import Image from "next/image";

export function PartnersSection() {
  const partners = [
    {
      name: "Partner 1",
      logo: "https://images.unsplash.com/photo-1598331668826-20cecc596b86?auto=format&fit=crop&q=80&w=250&h=100&crop=entropy",
    },
    {
      name: "Partner 2",
      logo: "https://images.unsplash.com/photo-1598331668826-20cecc596b86?auto=format&fit=crop&q=80&w=250&h=100&crop=entropy",
    },
    {
      name: "Partner 3",
      logo: "https://images.unsplash.com/photo-1598331668826-20cecc596b86?auto=format&fit=crop&q=80&w=250&h=100&crop=entropy",
    },
    {
      name: "Partner 4",
      logo: "https://images.unsplash.com/photo-1598331668826-20cecc596b86?auto=format&fit=crop&q=80&w=250&h=100&crop=entropy",
    },
  ];

  return (
    <div className="bg-gray-100 py-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {partners.map((partner, index) => (
            <div key={index} className="flex items-center justify-center p-4">
              <div className="h-16 w-full relative grayscale opacity-70">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
