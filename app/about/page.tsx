"use client";

import {
  ShieldCheck,
  Users,
  Building2,
  Clock3,
  Target,
  Eye,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";

const stats = [
  {
    number: "500+",
    title: "Service Centers",
    icon: Building2,
  },
  {
    number: "25,000+",
    title: "Happy Customers",
    icon: Users,
  },
  {
    number: "4.9★",
    title: "Customer Rating",
    icon: ShieldCheck,
  },
  {
    number: "24/7",
    title: "Support",
    icon: Clock3,
  },
];

const team = [
  {
    name: "Rahul Sharma",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a",
  },
  {
    name: "Priya Verma",
    role: "Operations Manager",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    name: "Amit Kumar",
    role: "Technical Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Sneha Patel",
    role: "Customer Success",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
  },
];

const timeline = [
  {
    year: "2022",
    title: "Company Started",
    desc: "Velciti was founded with the vision of digitizing vehicle servicing.",
  },
  {
    year: "2023",
    title: "100+ Service Centers",
    desc: "Expanded across multiple cities with trusted garages.",
  },
  {
    year: "2024",
    title: "10,000 Customers",
    desc: "Reached a major customer milestone through quality service.",
  },
  {
    year: "2025",
    title: "500+ Partners",
    desc: "Became one of India's fastest growing vehicle service platforms.",
  },
];

const faqs = [
  {
    q: "What is Velciti?",
    a: "Velciti is an online vehicle service platform that connects customers with trusted service centers.",
  },
  {
    q: "Can I book pickup & drop?",
    a: "Yes, selected service centers provide pickup and drop facilities.",
  },
  {
    q: "Do you support all vehicle types?",
    a: "Yes. We support bikes, cars, SUVs and commercial vehicles.",
  },
  {
    q: "Is customer support available?",
    a: "Yes, our support team is available 24/7.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}

      <section
        className="relative h-[80vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            About
            <span className="text-blue-500"> Velciti</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl">
            India's trusted digital platform connecting vehicle owners with
            premium service centers for hassle-free maintenance.
          </p>
        </div>
      </section>

      {/* INTRO */}

      <section className="py-20 max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <img
            src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c"
            className="rounded-2xl shadow-2xl"
          />

          <div>

            <h2 className="text-4xl font-bold mb-6">
              Who We Are
            </h2>

            <p className="text-gray-300 leading-8">
              Velciti is a premium vehicle servicing platform designed
              to simplify vehicle maintenance. We partner with verified
              garages, provide online booking, live tracking, transparent
              pricing and exceptional customer support to ensure every
              vehicle owner receives reliable and professional service.
            </p>

          </div>

        </div>

      </section>

      {/* Mission Vision */}

      <section className="bg-zinc-900 py-20">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6">

          <div className="bg-black rounded-2xl p-8 border border-zinc-800">

            <Target className="text-blue-500 mb-5" size={45} />

            <h2 className="text-3xl font-bold mb-4">
              Our Mission
            </h2>

            <p className="text-gray-400 leading-8">
              To make vehicle servicing transparent, affordable and accessible
              through technology while ensuring complete customer satisfaction.
            </p>

          </div>

          <div className="bg-black rounded-2xl p-8 border border-zinc-800">

            <Eye className="text-blue-500 mb-5" size={45} />

            <h2 className="text-3xl font-bold mb-4">
              Our Vision
            </h2>

            <p className="text-gray-400 leading-8">
              To become India's largest digital automobile service ecosystem
              trusted by millions of vehicle owners and service providers.
            </p>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE */}

      <section className="py-20 max-w-7xl mx-auto px-6">

        <h2 className="text-center text-4xl font-bold mb-14">
          Why Choose Velciti
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {[
            "Verified Service Centers",
            "Affordable Pricing",
            "Pickup & Drop",
            "Real-Time Tracking",
          ].map((item) => (

            <div
              key={item}
              className="bg-zinc-900 p-8 rounded-xl hover:bg-blue-600 transition"
            >
              <CheckCircle2 className="mb-5" />

              <h3 className="font-semibold text-xl">
                {item}
              </h3>

            </div>

          ))}

        </div>

      </section>

      {/* STATS */}

      <section className="bg-blue-600 py-20">

        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 px-6">

          {stats.map((stat) => {

            const Icon = stat.icon;

            return (

              <div
                key={stat.title}
                className="text-center"
              >

                <Icon
                  size={42}
                  className="mx-auto mb-4"
                />

                <h2 className="text-4xl font-bold">
                  {stat.number}
                </h2>

                <p>{stat.title}</p>

              </div>

            );

          })}

        </div>

      </section>

      {/* TEAM */}

      <section className="py-20 max-w-7xl mx-auto px-6">

        <h2 className="text-4xl text-center font-bold mb-14">
          Meet Our Team
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {team.map((member) => (

            <div
              key={member.name}
              className="bg-zinc-900 rounded-2xl overflow-hidden"
            >

              <img
                src={member.image}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold">
                  {member.name}
                </h3>

                <p className="text-blue-400">
                  {member.role}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* TIMELINE */}

      <section className="bg-zinc-900 py-20">

        <h2 className="text-center text-4xl font-bold mb-14">
          Our Journey
        </h2>

        <div className="max-w-5xl mx-auto space-y-8 px-6">

          {timeline.map((item) => (

            <div
              key={item.year}
              className="border-l-4 border-blue-500 pl-8"
            >

              <h3 className="text-blue-400 text-xl font-bold">
                {item.year}
              </h3>

              <h4 className="text-2xl font-semibold mt-2">
                {item.title}
              </h4>

              <p className="text-gray-400 mt-2">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* TRUST */}

      <section className="py-20 text-center max-w-5xl mx-auto px-6">

        <ShieldCheck
          className="mx-auto text-blue-500 mb-6"
          size={70}
        />

        <h2 className="text-4xl font-bold mb-6">
          Trusted by Thousands
        </h2>

        <p className="text-gray-300 text-lg leading-8">
          Every partner garage undergoes quality verification.
          Our transparent pricing, experienced mechanics and
          customer-first approach have earned the trust of
          thousands of vehicle owners across India.
        </p>

      </section>

      {/* FAQ */}

      <section className="bg-zinc-900 py-20">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-center text-4xl font-bold mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">

            {faqs.map((faq) => (

              <div
                key={faq.q}
                className="bg-black rounded-xl p-6"
              >

                <h3 className="text-xl font-semibold mb-3">
                  {faq.q}
                </h3>

                <p className="text-gray-400">
                  {faq.a}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24 text-center">

        <h2 className="text-5xl font-bold mb-6">
          Ready to Service Your Vehicle?
        </h2>

        <p className="text-gray-400 mb-10">
          Book trusted mechanics in just a few clicks.
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 transition px-10 py-4 rounded-xl font-semibold inline-flex items-center gap-3">
          <PhoneCall size={20} />
          Contact Us
        </button>

      </section>

    </main>
  );
}