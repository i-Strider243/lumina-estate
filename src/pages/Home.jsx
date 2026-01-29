import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { parseSmartSearch } from "../../services/geminiService";
import PropertyCard from "./PropertyCard";
import { dataItemsList } from "../../constants";
import { Button } from '../components/ui/button';
import { ArrowRight, Star, Shield, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const featuredProperties = dataItemsList.items.filter((p) => p.featured).slice(0, 3);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Use AI to parse the query into filters, then navigate
    // We'll pass the raw query and let the Listings page handle the parsing or store it in context
    // For now, simpler approach: navigate with query param
    const filters = await parseSmartSearch(searchQuery);
    setIsSearching(false);

    if (filters) {
      // Construct query string
      const params = new URLSearchParams();
      if (filters.minPrice)
        params.append("minPrice", filters.minPrice.toString());
      if (filters.maxPrice)
        params.append("maxPrice", filters.maxPrice.toString());
      if (filters.beds) params.append("beds", filters.beds.toString());
      if (filters.type) params.append("type", filters.type);
      if (filters.amenities)
        params.append("amenities", filters.amenities.join(","));
      navigate(`/listings?${params.toString()}`);
    } else {
      // Fallback to text search
      navigate(`/listings?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="w-full min-h-screen bg-linear-to-br from-blue-50 to-orange-100">
      {/* Hero Section */}
      <section className="relative h-150 flex items-center justify-center bg-gray-900">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/home-image.jpg"
            alt="Luxury Home"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 animate-fade-in-up">
            Find Your Sanctuary <br />{" "}
            <span className="text-indigo-400">Not Just A Place To Sleep</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover a curated collection of exclusive properties. From urban
            lofts to countryside villas, find a home that matches your
            lifestyle.
          </p>
          <form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto relative group"
          >
            <div className="relative flex items-center">
              <InputGroup className="bg-white backdrop-blur-sm shadow-xl rounded-full w-full">
                <InputGroupInput
                  placeholder="Try 'Modern condo in Miami under 2M with a pool'..."
                  className="p-4 w-full pl-12 pr-32 mr-2 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:ring-indigo-500 transition-all text-base md:text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="submit"
                    disabled={isSearching}
                    className="rounded-full px-6 py-4.5 h-auto bg-indigo-600 hover:bg-indigo-700 text-blue-600 font-black"
                  >
                    {isSearching ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Thinking...
                      </span>
                    ) : (
                      "Search"
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </form>
          <p className="mt-4 text-sm text-gray-400">
            Powered by Gemini AI for smart natural language filtering
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6 lg:px-8">
        {/* Featured Listings */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Featured Properties for you.
                </h2>
                <p className="text-gray-500 mt-2">
                  Explore our most exclusive and highly rated homes.
                </p>
              </div>
              <Link
                to="/listings"
                className="hidden sm:flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
              >
                View All{" "}
                <ArrowRight className="ml-2 h-5 w-5 animate-slide-right" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="mt-12 text-center sm:hidden">
              <Link
                to="/listings"
                className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800"
              >
                View All Listings{" "}
                <ArrowRight className="ml-2 h-5 w-5 animate-slide-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* Unique Selling Points */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <Card>
                <CardHeader>
                  <div className="w-16 h-16 mt-2 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Star className="h-8 w-8 text-indigo-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-3">
                    Premium Listings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500">
                    Hand-picked properties ensuring quality, luxury, and comfort
                    for every client.
                  </p>
                </CardContent>
                <CardFooter className="bg-amber-100 mt-auto"></CardFooter>
              </Card>
              <img
                src="/images/section-images/section-img-1.jpg"
                alt="Property 1"
                className="w-full h-75 object-cover rounded-xl"
              />
              <Card>
                <CardHeader>
                  <div className="w-16 h-16 mt-2 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Zap className="h-8 w-8 text-indigo-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-3">
                    AI-Powered Search
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500">
                    Describe your dream home in plain English, and our smart
                    algorithms find the perfect match.
                  </p>
                </CardContent>
                <CardFooter className="bg-amber-100 mt-auto"></CardFooter>
              </Card>
              <img
                src="/images/section-images/section-img-2.jpg"
                alt="Property 1"
                className="w-full h-75 object-cover rounded-xl"
              />
              <Card>
                <CardHeader>
                  <div className="w-16 h-16 mt-2 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Shield className="h-8 w-8 text-indigo-600" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-3">
                    Verified Agents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500">
                    Connect with top-rated local experts who are vetted for
                    their professionalism.
                  </p>
                </CardContent>
                <CardFooter className="bg-amber-100 mt-auto"></CardFooter>
              </Card>
              <img
                src="/images/section-images/section-img-3.jpg"
                alt="Property 3"
                className="w-full h-75 object-cover rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="py-20 bg-indigo-700">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Stay Updated on Market Trends
            </h2>
            <p className="text-indigo-100 mb-8 text-lg">
              Join 50,000+ subscribers receiving the latest property news and
              exclusive off-market listings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white border-2 max-w-sm text-indigo-700 font-bold placeholder:text-gray-600"
              />
              <Button className="px-8 py-6 bg-white text-indigo-700 font-bold rounded-md hover:bg-gray-100 transition-colors">
                Subscribe
              </Button>
              {/* Add pop up on submit */}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default Home;