import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Bed,
  Bath,
  Move,
  CheckCircle,
  ArrowLeft,
  Phone,
} from "lucide-react";
import { items } from "@wix/data";
import { createClient, OAuthStrategy } from "@wix/sdk";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, CartesianGrid } from "recharts";
import { Separator } from "@/components/ui/separator";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

// Mock price history data
const PRICE_HISTORY = [
  { month: "Jan", price: 920000 },
  { month: "Feb", price: 940000 },
  { month: "Mar", price: 935000 },
  { month: "Apr", price: 950000 },
  { month: "May", price: 980000 },
  { month: "Jun", price: 950000 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
};

const myWixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: import.meta.env.VITE_WIX_STUDIO_HEADLESS_CMS_CLIENT_ID,
  }),
});

const dataItemsList = await myWixClient.items.query("LuminaEstatesCms").find();

function CurrentDateTime() {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      // Format date: "Sunday, December 03, 2023"
      const datePart = now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "2-digit",
      });

      // Format time: "9:00 AM"
      const timePart = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

      setDateTime(`${datePart} at ${timePart}`);
    };

    updateDateTime(); // initial call
    const interval = setInterval(updateDateTime, 1000); // update every second

    return () => clearInterval(interval); // cleanup
  }, []);

  return <div>{dateTime}</div>;
}

export { CurrentDateTime };

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const found = dataItemsList.items.find((p) => p.id === id);
    setProperty(found || null);
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Property Not Found
          </h2>
          <Link
            to="/listings"
            className="text-indigo-600 hover:underline mt-4 block"
          >
            Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Image Gallery Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/listings"
          className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Listings
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-100 md:h-125">
          {/* Main Image */}
          <div className="h-full rounded-2xl overflow-hidden shadow-sm relative group">
            <img
              src={property.propertyImage}
              alt={property.title}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
          {/* Grid of secondary images */}
          <div className="hidden md:grid grid-cols-2 gap-4 h-full">
            {property.images &&
              property.images.slice(0, 4).map((img, id) => (
                <div
                  key={id}
                  className={`rounded-xl overflow-hidden cursor-pointer relative ${
                    activeImage === id ? "ring-4 ring-indigo-500" : ""
                  }`}
                  onClick={() => setActiveImage(id)}
                >
                  <img
                    src={img}
                    alt={`View ${id}`}
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  />
                  {id === 3 && property.images.length > 4 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-xl">
                      +{property.images.length - 4}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          <CurrentDateTime />
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                  {property.title}
                </h1>
                <div className="flex items-center text-gray-500 mt-2">
                  <MapPin className="h-5 min-w-5 mt-1 mr-1 self-start" />
                  <span className="text-lg">{property.address}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl sm:text-3xl font-bold text-indigo-600">
                  {formatter.format(property.price)}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Est. Payment: $4,500/mo
                </p>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-8 justify-between mt-8 border-t border-b border-gray-100 py-6">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-gray-900">
                  {property.bedrooms}
                </span>
                <span className="text-gray-500 flex items-center mt-1">
                  <Bed className="h-4 w-4 mr-1" /> Beds
                </span>
              </div>
              <div className="w-px bg-gray-200"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-gray-900">
                  {property.bathrooms}
                </span>
                <span className="text-gray-500 flex items-center mt-1">
                  <Bath className="h-4 w-4 mr-1" /> Baths
                </span>
              </div>
              <div className="w-px bg-gray-200"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-gray-900">
                  {property.areaSquareFeet}
                </span>
                <span className="text-gray-500 flex items-center mt-1">
                  <Move className="h-4 w-4 mr-1" /> Sq Ft
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Description
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {property.description}
              <br />
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Amenities
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center text-gray-700 p-3 bg-gray-50 rounded-lg"
                >
                  <CheckCircle className="h-5 w-5 text-indigo-500 mr-2" />
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price History Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Price History</CardTitle>
            <CardDescription>January - June</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={PRICE_HISTORY}
                margin={{
                  left: 12,
                  right: 12,
                }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Line
                  dataKey="price"
                  type="natural"
                  stroke="var(--color-desktop)"
                  strokeWidth={2}
                  dot={{
                    fill: "var(--color-desktop)",
                  }}
                  activeDot={{
                    r: 6,
                  }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className="flex-col items-start gap-2 text-sm">
            <div className="flex gap-2 leading-none font-medium">
              Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground leading-none">
              Showing price varaiations for the last 6 months
            </div>
          </CardFooter>
        </Card>

        {/* Sidebar / Contact Agent */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Contact Agent
            </h3>

            {property.agent && (
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100"
                />
                <div>
                  <p className="font-bold text-gray-900 text-lg">
                    {property.agent.name}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Listing Agent • 5★ Rating
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <FieldSet>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="username">Full Name</FieldLabel>
                    <Input
                      type="text"
                      id="username"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="username">Email Address</FieldLabel>
                    <Input
                      type="email"
                      id="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="username">Phone</FieldLabel>
                    <Input
                      type="number"
                      id="number"
                      placeholder="Your Phone"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="username">Message</FieldLabel>
                    <Textarea
                      placeholder="I am interested in this property..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </Field>
                  <Field>
                    <Button
                      className="w-full py-3 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 text-gray-700 rounded-lg shadow-md hover:shadow-lg transform transition-all active:scale-95"
                      onClick={() =>
                        toast(
                          "Your message has been sent, our agent will contact you shortly.",
                          {
                            description: <CurrentDateTime />,
                            duration: 6000,
                          },
                        )
                      }
                    >
                      Send Message
                    </Button>
                  </Field>
                </FieldGroup>
              </FieldSet>
            </form>
            <Separator className="my-8" />
            <div className="mt-6 flex flex-col space-y-3">
              <Button className="flex items-center justify-center w-full py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                <Phone className="h-4 w-4 mr-2" /> Call Agent
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
