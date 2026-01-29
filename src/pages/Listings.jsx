import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Filter,
  Map as MapIcon,
  List as ListIcon,
  Search,
  ChevronDown,
} from "lucide-react";
import PropertyCard from "./PropertyCard";
import InteractiveMap from "./InteractiveMap";
import { dataItemsList } from "../../constants";
import { PROPERTY_TYPES, AMENITIES_LIST } from "../../constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const Listings = () => {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState("list"); // Mobile view mode
  
  // Initialize filters from URL params
  const getInitialFilters = () => {
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const bedrooms = searchParams.get("beds");
    const type = searchParams.get("type");
    const amenities = searchParams.get("amenities");
    const q = searchParams.get("q");

    return {
      minPrice: minPrice ? Number(minPrice) : 0,
      maxPrice: maxPrice ? Number(maxPrice) : 20000000,
      bedrooms: bedrooms ? Number(bedrooms) : 0,
      bathrooms: 0,
      type: type || null,
      amenities: amenities ? amenities.split(",") : [],
      searchQuery: q || "",
    };
  };

  const [filters, setFilters] = useState(getInitialFilters());
  const [selectedPropertyId, setSelectedPropertyId] = useState(undefined);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const breakpoint = 640
  const [size, setSize] = useState(window.innerWidth);
  const [isMobile, setIsMobile] = useState(
    size < breakpoint ? true : false,
  );

  useEffect(() => {
    const handleResize = () => {
      setSize(window.innerWidth)
      setIsMobile(size < breakpoint);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  },[size,isMobile]);
 
  // Filtered Properties Memoization - recompute only when filters change
  const filteredProperties = useMemo(() => {
    return dataItemsList.items.filter((p) => {
      const matchesPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
      const matchesBeds = p.bedrooms >= filters.bedrooms;
      const matchesType = filters.type ? p.type === filters.type : true;
      const matchesAmenities =
        filters.amenities.length === 0 ||
        filters.amenities.every((a) => p.amenities.includes(a));
      const matchesSearch = filters.searchQuery
        ? p.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
          p.address.toLowerCase().includes(filters.searchQuery.toLowerCase())
        : true;

      return (
        matchesPrice &&
        matchesBeds &&
        matchesType &&
        matchesAmenities &&
        matchesSearch
      );
    });
  }, [filters]);

  const toggleAmenity = (amenity) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  return (
    <section className="flex flex-col h-[calc(100vh-4px)] overflow-hidden">
      {/* Filters Bar - Sticky to the top of the page */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex flex-wrap max-[700px]:flex-col max-[700px]:items-start gap-4 shadow-sm">
        <div className="sm:flex-1 min-w-50 max-[700px]:w-full relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="City, Zip, Neighborhood..."
            className="w-full pl-9 pr-3 py-1.25 border border-gray-300 rounded-lg text-sm focus:ring-indigo-500 focus:border-indigo-500"
            value={filters.searchQuery}
            onChange={(e) =>
              setFilters({ ...filters, searchQuery: e.target.value })
            }
          />
        </div>

        {/* Desktop Filters View */}
        <div className="hidden sm:flex items-center gap-3">
          <Select
            className="bg-white"
            id="mobile-property-type"
            onValueChange={(value) =>
              setFilters({
                ...filters,
                type: value === "Any Type" ? null : value,
              })
            }
          >
            <SelectTrigger className="w-45">
              <SelectValue placeholder="House Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel className="bg-white">Property Type</SelectLabel>
                <SelectItem value="Any Type">Any Type</SelectItem>
                {PROPERTY_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            id="mobile-property-beds"
            onValueChange={(value) =>
              setFilters({ ...filters, bedrooms: Number(value) })
            }
          >
            <SelectTrigger className="w-45">
              <SelectValue placeholder="Number of Beds" />
            </SelectTrigger>
            <SelectContent value={filters.bedrooms}>
              <SelectGroup>
                <SelectLabel>Bed Count</SelectLabel>
                <SelectItem value="0">Any Beds</SelectItem>
                {[1, 2, 3, 4, 5].map((n) => (
                  <SelectItem key={n} value={n}>
                    {n}+ Beds
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="border border-input">
                <span className="text-sm text-muted-foreground">Amenities</span>
                <ChevronDown className="ml-2 h-4 w-4 text-gray-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Appearance</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {AMENITIES_LIST.map((amenity) => (
                <DropdownMenuCheckboxItem
                  key={amenity}
                  checked={filters.amenities.includes(amenity)}
                  onCheckedChange={() => toggleAmenity(amenity)}
                  onSelect={(event) => event.preventDefault()}
                >
                  {amenity}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="sm:hidden flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="px-3 py-4.5 w-full"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
            <Button
              onClick={() => {
                setViewMode("list");
                setSelectedPropertyId(undefined);
              }}
              className={`p-1 rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-white shadow text-indigo-600"
                  : "text-gray-500"
              }`}
            >
              <ListIcon className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => setViewMode("map")}
              className={`p-1 rounded-md transition-colors ${
                viewMode === "map"
                  ? "bg-white shadow text-indigo-600"
                  : "text-gray-500"
              }`}
            >
              <MapIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Filters Expanded */}
      {showMobileFilters && (
        <div className="sm:hidden bg-gray-50 border-b border-gray-200 p-4 space-y-4 animate-fade-in-down z-10">
          <div>
            <Label
              htmlFor="mobile-property-type"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              House Type
            </Label>
            <Select
              defaultValue="Any Type"
              id="mobile-property-type"
              onValueChange={(value) =>
                setFilters({
                  ...filters,
                  type: value === "Any Type" ? null : value,
                })
              }
            >
              <SelectTrigger className="w-45">
                <SelectValue placeholder="House Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Property Type</SelectLabel>
                  <SelectItem value="Any Type">Any Type</SelectItem>
                  {PROPERTY_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label
              htmlFor="mobile-property-beds"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Min Beds
            </Label>

            <Select
              id="mobile-property-beds"
              onValueChange={(value) =>
                setFilters({ ...filters, bedrooms: Number(value) })
              }
            >
              <SelectTrigger className="w-45">
                <SelectValue placeholder="Number of Beds" />
              </SelectTrigger>
              <SelectContent value={filters.bedrooms}>
                <SelectGroup>
                  <SelectLabel>Bed Count</SelectLabel>
                  <SelectItem value="0">Any Beds</SelectItem>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <SelectItem key={n} value={n}>
                      {n}+ Beds
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Amenities
            </Label>
            <div className="flex flex-wrap gap-2">
              {AMENITIES_LIST.map((amenity) => (
                <Button
                  key={amenity}
                  onClick={() => toggleAmenity(amenity)}
                  className={`px-3 py-1 text-xs rounded-full border ${
                    filters.amenities.includes(amenity)
                      ? "bg-indigo-100 border-indigo-200 text-indigo-700"
                      : "bg-white border-gray-200 text-gray-600"
                  }`}
                >
                  {amenity}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex overflow-hidden relative">
        {/* List View - Scrollable */}
        <div
          className={`w-full md:w-1/2 lg:w-3/5 overflow-y-auto no-scrollbar bg-gray-100 p-4 sm:p-6 transition-transform duration-300 ${
            viewMode === "map" ? `hidden min-[610px]:block` : "block"
          }`}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {filteredProperties.length} Properties Found
            </h2>
            <div className="text-sm text-gray-500">
              Sort by: <span className="font-medium text-gray-900">Newest</span>
            </div>
          </div>

          {/* Hover Effect for the property cards - when a user hovers on a card it's detail is shown on the map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className={`transition-all duration-300 ${
                  selectedPropertyId === property.id
                    ? "ring-2 ring-indigo-500 ring-offset-2 rounded-lg"
                    : ""
                }`}
                onMouseEnter={() => {
                  if (isMobile) return;
                  setSelectedPropertyId(property.id);
                }}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>

          {/* Clear all filters when no properties are found */}
          {filteredProperties.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">
                No properties match your criteria.
              </p>
              <Button
                variant="secondary"
                className="mt-4"
                onClick={() =>
                  setFilters({
                    minPrice: 0,
                    maxPrice: 20000000,
                    bedrooms: 0,
                    bathrooms: 0,
                    type: null,
                    searchQuery: "",
                    amenities: [],
                  })
                }
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Map View - Sticky on Desktop */}
        <div
          className={`w-full md:w-1/2 lg:w-2/5 h-full relative ${
            viewMode === "list" ? "hidden min-[640px]:block" : "block"
          }`}
        >
          <InteractiveMap
            properties={filteredProperties}
            selectedId={selectedPropertyId}
            viewMode={viewMode}
            onSelect={(id) => {
              setSelectedPropertyId(id);
            }}
          />
          {/* Mobile "Back to List" Float */}
          {viewMode === "map" && (
            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 md:hidden">
              <Button
                onClick={() => {
                  setViewMode("list");
                  setSelectedPropertyId(undefined);
                }}
                className="rounded-full shadow-lg text-black px-6"
              >
                View List
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Listings;
