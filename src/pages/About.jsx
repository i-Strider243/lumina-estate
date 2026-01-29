import React from 'react';
import { TEAM_MEMBERS } from "../../constants";

const About = () => {
  return (
    <section className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
           <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Redefining Real Estate</h1>
           <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">We are building the future of property discovery with cutting-edge technology and a human-first approach.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                 <img 
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" 
                    alt="Team meeting" 
                    className="rounded-2xl shadow-xl"
                />
            </div>
            <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                <p className="text-lg text-gray-600">
                    At Lumina Estates, we believe finding a home should be an inspiring journey, not a stressful chore. We combine advanced AI algorithms with local market expertise to match people with properties that truly fit their lives.
                </p>
                <div className="border-l-4 border-indigo-600 pl-4 py-2 bg-gray-50">
                    <p className="italic text-gray-700 font-medium">"Home is not a place, it's a feeling."</p>
                </div>
                <p className="text-lg text-gray-600">
                    Founded in 2024, we've helped thousands of families find their dream homes across the country. Our commitment to transparency, innovation, and integrity sets us apart in a crowded market.
                </p>
            </div>
        </div>

        <div className="mt-24">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">The Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {TEAM_MEMBERS.map(member => {
                    const {id, name, role, image, bio} = member;
                    return (
                    <div key={id} className="text-center group">
                        <div className="relative inline-block mb-4">
                            <img 
                                src={image} 
                                alt={role} 
                                className="w-40 h-40 rounded-full object-cover mx-auto grayscale group-hover:grayscale-0 transition-all duration-300" 
                            />
                            <div className="absolute inset-0 rounded-full border-2 border-indigo-500 scale-105 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                        <p className="text-indigo-600">{role}</p>
                        <p className='text-sm' >{bio}</p>
                    </div>
                    )
                })}
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
