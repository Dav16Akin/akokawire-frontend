"use client"

import React, { useState } from "react";
import {
  Flame,
  MessageSquare,
  ChevronRight,
  Zap,
  Volume2,
  Menu,
  X,
  Send,
} from "lucide-react";
import type {
  HeaderProps,
  NewsItem,
  NewsCardProps,
  PartyItem,
  PartyCardProps,
  ConfessionItem,
} from "./types";

const Header = ({ activeTab, setActiveTab }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black border-b-4 border-red-600 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div
            className="shrink-0 flex items-center gap-2 cursor-pointer"
            onClick={() => setActiveTab("home")}
          >
            <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
              <Zap className="text-black font-bold" size={20} />
            </div>
            <span className="text-white text-2xl font-black tracking-tighter uppercase font-mono">
              AKOKA<span className="text-red-600">WIRE</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {["Home", "The Tea", "Raves", "Confessions"].map((item) => {
                const value = item.toLowerCase().replace(" ", "");
                const isActive =
                  activeTab === (value === "home" ? "home" : value);
                return (
                  <button
                    key={item}
                    onClick={() =>
                      setActiveTab(value === "home" ? "home" : value)
                    }
                    className={`px-3 py-2 text-sm font-bold uppercase tracking-widest transition-all duration-0
                      ${
                        isActive
                          ? "bg-red-600 text-black translate-x-1 translate-y-1 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]"
                          : "text-gray-300 hover:text-white hover:bg-red-600/20"
                      }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="bg-white p-1 text-black hover:bg-red-600 transition-colors rounded-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black border-t-2 border-red-600 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {["Home", "The Tea", "Raves", "Confessions"].map((item) => {
              const value = item.toLowerCase().replace(" ", "");
              return (
                <button
                  key={item}
                  onClick={() => {
                    setActiveTab(value === "home" ? "home" : value);
                    setIsMenuOpen(false);
                  }}
                  className="text-white hover:bg-red-600 hover:text-black block px-3 py-4 text-base font-bold uppercase w-full text-left border-b border-gray-800 last:border-0"
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

const Marquee = () => {
  return (
    <div className="bg-white overflow-hidden py-2 border-b-4 border-black relative">
      <div className="whitespace-nowrap animate-marquee flex gap-8">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="text-black font-mono font-bold uppercase tracking-widest text-sm flex items-center gap-4"
          >
            <span className="w-2 h-2 bg-red-600 inline-block"></span>
            ENGINEERING BOYS CAUGHT SLEEPING IN LABS
            <span className="w-2 h-2 bg-red-600 inline-block"></span>
            NEW JAGA JAGA OUTLET OPENING AT NEW HALL
            <span className="w-2 h-2 bg-red-600 inline-block"></span>
            EXAMS POSTPONED?? (JUST KIDDING, GO READ)
          </span>
        ))}
      </div>
      <style jsx>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

const Hero = () => {
  return (
    <div className="relative bg-black min-h-[60vh] flex items-center justify-center overflow-hidden border-b-4 border-red-600">
      {/* Abstract Background Grid */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Glitch Effect Text */}
      <div className="relative z-10 text-center px-4">
        <h1
          className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none mb-4 glitch-text"
          data-text="UNILAG"
        >
          UNILAG
        </h1>
        <h2
          className="text-4xl md:text-7xl font-black text-transparent stroke-white bg-clip-text bg-white/10 uppercase tracking-tighter leading-none mb-8 glitch-text-2"
          data-text="UNFILTERED"
        >
          UNFILTERED
        </h2>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-12">
          <button className="bg-red-600 text-black px-8 py-4 font-black uppercase text-xl border-2 border-transparent hover:bg-black hover:text-red-600 hover:border-red-600 transition-all duration-0 rounded-none shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2">
            Spill The Tea
          </button>
          <button className="bg-white text-black px-8 py-4 font-black uppercase text-xl border-2 border-transparent hover:bg-black hover:text-white hover:border-white transition-all duration-0 rounded-none shadow-[8px_8px_0px_0px_#ff0000] hover:shadow-none hover:translate-x-2 hover:translate-y-2">
            Join The Cult(ure)
          </button>
        </div>
      </div>

      <style jsx>{`
        .glitch-text {
          position: relative;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
        }
        .glitch-text::before {
          left: 2px;
          text-shadow: -1px 0 #ff0000;
          clip: rect(24px, 550px, 90px, 0);
          animation: glitch-anim-2 3s infinite linear alternate-reverse;
        }
        .glitch-text::after {
          left: -2px;
          text-shadow: -1px 0 #00ffff;
          clip: rect(85px, 550px, 140px, 0);
          animation: glitch-anim 2.5s infinite linear alternate-reverse;
        }
        @keyframes glitch-anim {
          0% {
            clip: rect(11px, 9999px, 81px, 0);
          }
          20% {
            clip: rect(87px, 9999px, 12px, 0);
          }
          40% {
            clip: rect(19px, 9999px, 120px, 0);
          }
          60% {
            clip: rect(5px, 9999px, 58px, 0);
          }
          80% {
            clip: rect(93px, 9999px, 17px, 0);
          }
          100% {
            clip: rect(31px, 9999px, 122px, 0);
          }
        }
        @keyframes glitch-anim-2 {
          0% {
            clip: rect(65px, 9999px, 100px, 0);
          }
          20% {
            clip: rect(2px, 9999px, 83px, 0);
          }
          40% {
            clip: rect(41px, 9999px, 18px, 0);
          }
          60% {
            clip: rect(23px, 9999px, 88px, 0);
          }
          80% {
            clip: rect(76px, 9999px, 4px, 0);
          }
          100% {
            clip: rect(55px, 9999px, 19px, 0);
          }
        }
      `}</style>
    </div>
  );
};

const NewsCard = ({ tag, title, author, time, image, hot }: NewsCardProps) => (
  <div className="group bg-black border-2 border-white hover:border-red-600 transition-colors duration-0 h-full flex flex-col">
    <div className="relative h-48 overflow-hidden border-b-2 border-white group-hover:border-red-600">
      {hot && (
        <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 z-10 uppercase animate-pulse">
          Hot Gist
        </div>
      )}
      {image ? (
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      ) : (
        <div className="w-full h-full bg-gray-900 flex items-center justify-center">
          <span className="text-gray-700 font-black text-4xl">NO IMG</span>
        </div>
      )}
      <div className="absolute bottom-0 left-0 bg-white text-black px-2 py-1 text-xs font-mono font-bold uppercase border-t-2 border-r-2 border-black">
        {tag}
      </div>
    </div>
    <div className="p-6 flex flex-col grow">
      <h3 className="text-xl md:text-2xl font-bold text-white mb-3 uppercase leading-tight group-hover:text-red-600 transition-colors">
        {title}
      </h3>
      <div className="mt-auto flex items-center justify-between text-gray-400 text-xs font-mono uppercase pt-4 border-t border-gray-800">
        <span>By {author}</span>
        <span>{time}</span>
      </div>
    </div>
  </div>
);

const PartyCard = ({ date, month, title, location, price }: PartyCardProps) => (
  <div className="flex border-2 border-white bg-black hover:bg-white group transition-colors duration-0">
    <div className="w-24 bg-red-600 text-white flex flex-col items-center justify-center p-2 border-r-2 border-white">
      <span className="text-3xl font-black leading-none">{date}</span>
      <span className="text-sm font-bold uppercase">{month}</span>
    </div>
    <div className="flex-1 p-4 flex flex-col justify-center">
      <h3 className="text-xl font-bold text-white group-hover:text-black uppercase mb-1">
        {title}
      </h3>
      <div className="flex items-center gap-4 text-xs font-mono text-gray-400 group-hover:text-gray-600 uppercase">
        <span>📍 {location}</span>
        <span className="text-red-500 font-bold group-hover:text-red-600">
          {price}
        </span>
      </div>
    </div>
    <div className="w-12 flex items-center justify-center border-l-2 border-white group-hover:border-black">
      <ChevronRight className="text-white group-hover:text-black" />
    </div>
  </div>
);

const ConfessionForm = (): React.ReactNode => {
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (submitted) {
    return (
      <div className="bg-green-600 border-2 border-white p-8 text-center animate-bounce">
        <h3 className="text-2xl font-black uppercase text-black">
          Message Sent!
        </h3>
        <p className="font-mono text-black">
          Your secret is safe with us (maybe).
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 underline font-bold uppercase"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-white font-mono text-xs uppercase mb-2">
          Subject (Keep it Spicy)
        </label>
        <input
          type="text"
          className="w-full bg-black border-2 border-gray-700 p-4 text-white focus:border-red-600 focus:outline-none rounded-none font-bold"
          placeholder="I SAW WHAT YOU DID AT AMPHITHEATRE..."
        />
      </div>
      <div>
        <label className="block text-white font-mono text-xs uppercase mb-2">
          The Tea
        </label>
        <textarea
          rows={4}
          className="w-full bg-black border-2 border-gray-700 p-4 text-white focus:border-red-600 focus:outline-none rounded-none"
          placeholder="Don't hold back..."
        ></textarea>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="anon"
          className="appearance-none w-4 h-4 border-2 border-red-600 checked:bg-red-600 rounded-none cursor-pointer"
        />
        <label
          htmlFor="anon"
          className="text-gray-400 text-xs font-mono uppercase"
        >
          Post Anonymously
        </label>
      </div>
      <button
        type="submit"
        className="w-full bg-white text-black py-4 font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors duration-0 flex items-center justify-center gap-2"
      >
        Send It <Send size={18} />
      </button>
    </form>
  );
};

const Footer = () => (
  <footer className="bg-red-600 text-black border-t-4 border-black pt-12 pb-6">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-black uppercase mb-4 tracking-tighter">
            AKOKA<span className="text-white">WIRE</span>
          </h2>
          <p className="font-mono text-sm max-w-md font-bold">
            The unofficial, uncensored, and unhinged voice of the University of
            Lagos student body. We report what the senate won't.
          </p>
        </div>
        <div>
          <h3 className="font-black uppercase text-white mb-4 border-b-2 border-black inline-block">
            Quick Links
          </h3>
          <ul className="space-y-2 font-mono text-sm font-bold">
            <li>
              <a href="#" className="hover:text-white hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Submit Gist
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Advertise
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Take Down Request
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-black uppercase text-white mb-4 border-b-2 border-black inline-block">
            Socials
          </h3>
          <ul className="space-y-2 font-mono text-sm font-bold">
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Twitter / X
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-black pt-6 flex flex-col md:flex-row justify-between items-center text-xs font-mono font-bold uppercase">
        <p>&copy; 2024 Akoka Wire. Built for the culture.</p>
        <p>Zero Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

const App = (): React.ReactNode => {
  const [activeTab, setActiveTab] = useState<string>("home");

  // Sample Data
  const news: NewsItem[] = [
    {
      id: 1,
      tag: "Gist",
      title: "Why Lagoon Front is the new Lovers Cove: An Investigation",
      author: "Love Doctor",
      time: "2 hrs ago",
      hot: true,
      image:
        "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      tag: "Campus Life",
      title: "Cabs prices hike again? We are walking to gate.",
      author: "Leg Benz",
      time: "4 hrs ago",
      hot: false,
      image:
        "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      tag: "Fashion",
      title: "Top 10 Fits from Education Faculty Week",
      author: "Drip God",
      time: "1 day ago",
      hot: false,
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      tag: "Sports",
      title: "Marines win again, but at what cost?",
      author: "Coach K",
      time: "2 days ago",
      hot: false,
      image:
        "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
  ];

  const parties: PartyItem[] = [
    {
      id: 1,
      date: "14",
      month: "FEB",
      title: "Red Cup Valentine Rage",
      location: "Mariere Hall Car Park",
      price: "₦2,000",
    },
    {
      id: 2,
      date: "21",
      month: "FEB",
      title: "Silent Disco: No Noise",
      location: "Sports Center",
      price: "₦1,500",
    },
    {
      id: 3,
      date: "05",
      month: "MAR",
      title: "Fresher's Welcome Rave",
      location: "Multipurpose Hall",
      price: "Free",
    },
  ];

  const confessions: ConfessionItem[] = [
    {
      id: 1,
      text: "I have a crush on my lecturer in Faculty of Arts. He wears suspenders and I think I'm in love.",
      time: "10 mins ago",
    },
    {
      id: 2,
      text: "To the guy who stole my charger at library... thunder will fire you.",
      time: "1 hour ago",
    },
    {
      id: 3,
      text: "I told my parents I need money for textbooks but I used it to buy hair.",
      time: "3 hours ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans selection:bg-red-600 selection:text-white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "home" && (
        <main>
          <Marquee />
          <Hero />

          {/* Trending Section */}
          <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-black">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-8 border-b-2 border-black pb-2">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter flex items-center gap-3">
                  <Flame className="text-red-600" size={40} />
                  Trending Gist
                </h2>
                <button className="hidden md:block font-mono text-sm font-bold uppercase underline hover:text-red-600">
                  View All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {news.map((item) => (
                  <NewsCard key={item.id} {...item} />
                ))}
              </div>
            </div>
          </section>

          {/* Split Section: Parties & Confessions */}
          <section className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Party Tracker */}
              <div>
                <div className="flex items-center gap-3 mb-8 border-b-2 border-red-600 pb-2">
                  <Volume2 className="text-red-600" size={32} />
                  <h2 className="text-3xl font-black uppercase tracking-tighter">
                    Party Tracker
                  </h2>
                </div>
                <div className="space-y-4">
                  {parties.map((party) => (
                    <PartyCard key={party.id} {...party} />
                  ))}
                </div>
                <button className="w-full mt-6 py-4 border-2 border-white font-bold uppercase hover:bg-white hover:text-black transition-colors duration-0">
                  See Full Calendar
                </button>
              </div>

              {/* Confessions Preview */}
              <div>
                <div className="flex items-center gap-3 mb-8 border-b-2 border-red-600 pb-2">
                  <MessageSquare className="text-red-600" size={32} />
                  <h2 className="text-3xl font-black uppercase tracking-tighter">
                    Latest Confessions
                  </h2>
                </div>
                <div className="space-y-4">
                  {confessions.map((c) => (
                    <div
                      key={c.id}
                      className="bg-gray-900 border border-gray-800 p-6 relative"
                    >
                      <div className="text-4xl text-gray-700 absolute top-2 left-2 font-serif">
                        "
                      </div>
                      <p className="relative z-10 font-mono text-sm leading-relaxed text-gray-300">
                        {c.text}
                      </p>
                      <span className="block mt-4 text-xs font-bold text-red-600 uppercase">
                        {c.time}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 bg-red-600 p-6 border-2 border-transparent hover:border-white">
                  <h3 className="font-black uppercase text-xl text-black mb-2">
                    Got a secret?
                  </h3>
                  <p className="text-sm font-mono text-black/80 mb-4">
                    Spill it anonymously. We won't judge (much).
                  </p>
                  <button
                    onClick={() => setActiveTab("confessions")}
                    className="bg-black text-white px-6 py-2 font-bold uppercase text-sm hover:bg-white hover:text-black transition-colors duration-0"
                  >
                    Submit Confession
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {activeTab === "thetea" && (
        <div className="bg-white min-h-screen pt-12 pb-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-6xl font-black uppercase mb-12 border-l-8 border-red-600 pl-6">
              The Tea ☕️
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mocking more content for the specific page */}
              {[...news, ...news].map((item, idx) => (
                <NewsCard key={idx} {...item} />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "raves" && (
        <div className="bg-black min-h-screen text-white pt-12 pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl font-black uppercase mb-12 border-l-8 border-red-600 pl-6">
              Raves & Events
            </h1>
            <div className="space-y-6">
              {parties.map((party) => (
                <PartyCard key={party.id} {...party} />
              ))}
              {parties.map((party) => (
                <PartyCard key={party.id + "dup"} {...party} />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "confessions" && (
        <div className="bg-gray-100 min-h-screen pt-12 pb-20 px-4">
          <div className="max-w-2xl mx-auto bg-black p-8 md:p-12 border-4 border-red-600 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.2)]">
            <h1 className="text-4xl md:text-5xl font-black uppercase text-white mb-2">
              Slam Book
            </h1>
            <p className="text-gray-400 font-mono mb-8 border-b border-gray-800 pb-4">
              Strictly anonymous. Strictly unhinged.
            </p>
            <ConfessionForm />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default App;
