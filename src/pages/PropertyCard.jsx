import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Move, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeaderFlex,
  CardTitle,
} from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";


export const PropertyCard = ({ property }) => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border gap-4">
      <CardHeaderFlex className="relative w-full px-0">
        <div className="relative h-64 bg-linear-to-t from-black/70 to-transparent overflow-hidden">
          <img
            className="w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            src={property.propertyImage}
            alt={property.title}
          />
          <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-4">
            <p className="text-white font-bold text-lg">
              {formatter.format(property.price)}
            </p>
          </div>
          {property.featured && (
            <Badge className="absolute top-3 left-3 bg-indigo-600 text-white border-none shadow-md">
              Featured
            </Badge>
          )}
        </div>
        <CardTitle className="text-blue-900 text-lg font-semibold line-clamp-1 px-4 mt-6">
          {property.title}
        </CardTitle>
        <CardDescription className="text-sm px-4 line-clamp-1">
          {property.address}
        </CardDescription>
        <CardAction className="absolute top-0 right-0 p-2">
          <Toggle
            className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-500 hover:text-red-500 transition-colors data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-red-500 data-[state=on]:*:[svg]:stroke-red-500"
            aria-label="Toggle bookmark"
            size="sm"
            variant="outline"
          >
            <Heart className="h-5 w-5" />
          </Toggle>
        </CardAction>
      </CardHeaderFlex>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4 text-indigo-500" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="w-px h-4 bg-gray-300"></div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-indigo-500" />
            <span>{property.bathrooms}</span>
          </div>
          <div className="w-px h-4 bg-gray-300"></div>
          <div className="flex items-center gap-1">
            <Move className="h-4 w-4 text-indigo-500" />
            <span>{property.areaSquareFeet}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link
          to={`/properties/${property.id}`}
          className="block w-full text-center py-2 bg-gray-50 hover:bg-indigo-50 text-indigo-600 font-medium rounded-md transition-colors text-sm"
        >
          Details
        </Link>
      </CardFooter>
    </Card>
  );
};

export default PropertyCard;
