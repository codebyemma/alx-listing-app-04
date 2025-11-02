import React from "react";
import ReviewSection from "./ReviewSection";
import { PropertyProps } from "@/interfaces";

type Props = {
  property: PropertyProps & { id?: string | number; description?: string };
};

const PropertyDetail: React.FC<Props> = ({ property }) => {
  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {property.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={property.image} alt={property.name} className="w-full h-96 object-cover rounded-md" />
          )}
          <h1 className="mt-4 text-2xl font-bold">{property.name}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">{property.address?.city}, {property.address?.state}, {property.address?.country}</p>
          {property.description && <p className="mt-2 text-gray-700 dark:text-gray-200">{property.description}</p>}
        </div>

        <aside className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
          <div className="mb-2">Price: <span className="font-medium">${property.price}</span></div>
          <div>Rating: <span className="text-yellow-500">⭐ {property.rating}</span></div>
          <div className="mt-4">
            <h4 className="font-semibold">Offers</h4>
            <ul className="mt-2 text-sm">
              <li>Beds: {property.offers?.bed}</li>
              <li>Showers: {property.offers?.shower}</li>
              <li>Occupants: {property.offers?.occupants}</li>
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <ReviewSection propertyId={property.id} />
      </section>
    </div>
  );
};

export default PropertyDetail;
