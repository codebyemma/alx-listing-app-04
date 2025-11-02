import React from "react";
import Link from "next/link";
import { PropertyProps } from "@/interfaces";

type Props = {
	property: PropertyProps & { id?: string | number };
};

const PropertyCard: React.FC<Props> = ({ property }) => {
	return (
		<div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
			{property.image && (
				// eslint-disable-next-line @next/next/no-img-element
				<img className="w-full h-48 object-cover" src={property.image} alt={property.name} />
			)}
			<div className="p-4">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{property.name}</h3>
				<p className="text-sm text-gray-600 dark:text-gray-300">{property.address?.city}, {property.address?.state}</p>
				<div className="mt-2 flex items-center justify-between">
					<span className="text-sm font-medium text-gray-900 dark:text-gray-100">${property.price}</span>
					<span className="text-sm text-yellow-500">⭐ {property.rating}</span>
				</div>
				<div className="mt-4">
					<Link href={`/property/${property.id}`} className="text-blue-600 hover:underline">View details</Link>
				</div>
			</div>
		</div>
	);
};

export default PropertyCard;