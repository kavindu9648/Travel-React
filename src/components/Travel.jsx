import React from "react";
export default function Travel() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white/60 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-10 flex items-center justify-between">
          <div className="text-2xl font-extrabold text-indigo-600">Travel</div>
          <nav className="hidden md:flex items-center gap-6 text-slate-700">
            <a href="#destinations" className="hover:text-slate-900">
              Home
            </a>
            <a href="#services" className="hover:text-slate-900">
              About
            </a>
            <a href="#testimonials" className="hover:text-slate-900">
              Tours Packages
            </a>
            <a href="#destinations" className="hover:text-slate-900">
              Attractions and Experiences
            </a>
            <a href="#destinations" className="hover:text-slate-900">
              Destination
            </a>
            <a href="#destinations" className="hover:text-slate-900">
              Blog
            </a>
            <a href="#destinations" className="hover:text-slate-900">
              Contact
            </a>
          </nav>
          <div>
            <a
              href="#book"
              className="bg-[#4DA8DA] text-white px-5 py-2.5 rounded-full font-semibold hover:bg-[#3a92c4]"
            >
              Book Now
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-screen bg-black overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1800&q=80"
            playsInline
            autoPlay
            muted
            loop
            preload="auto"
          >
            <source src="/videos/seamless-sri-lanka.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/30 z-10"></div>

          <div className="absolute inset-0 z-20 flex items-start justify-center px-6 pt-32 pb-20">
            <div className="text-white max-w-4xl text-center">
              <h1 className="text-3xl sm:text-5xl font-bold drop-shadow-lg">
                Where Every Step Tells a Story
              </h1>
              <p className="mt-4 text-lg sm:text-xl drop-shadow-md pt-38 pb-10">
                The most complete tour management system for tour <br></br>and
                hotel booking.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#packages"
                  className="px-8 py-3 bg-[#4DA8DA] hover:bg-[#3a92c4] text-white font-semibold rounded-full transition-all shadow-lg text-sm sm:text-base"
                >
                  View Packages
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/40 text-white font-semibold rounded-full transition-all shadow-lg text-sm sm:text-base"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative text-center mb-16">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl md:text-9xl font-black text-gray-100 uppercase tracking-widest select-none pointer-events-none">
              Main Destinations
            </span>

            <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-gray-900">
              Main Destinations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="absolute top-4 left-4 z-20 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md animate-pulse">
                NEW
              </div>

              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src="/public/images/3afc530282fa8b67519a15fdbd539238.jpg"
                  alt="Travel Tour Light"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="py-6 text-center border-t border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                  Travel Tour Light
                </h3>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src="/public/images/21e532e27dbe4d2fa9db169b7351a0fc.jpg"
                  alt="City Tour"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="py-6 text-center border-t border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                  City Tour
                </h3>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src="/public/images/f916682fbcd1e777fd759d003554d3de.jpg"
                  alt="Luxury Voyage"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="py-6 text-center border-t border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                  Luxury Voyage
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16 relative">
              <div className="w-0.5 h-24 bg-blue-500 mb-6"></div>

              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-8xl font-black text-gray-50 uppercase tracking-wide select-none pointer-events-none whitespace-nowrap z-0">
                Join With Us
              </span>

              <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Enjoy Our Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="absolute top-5 left-5 z-20 bg-red-600 text-white text-xs font-bold w-12 h-12 flex items-center justify-center rounded-full shadow-md">
                  New
                </div>

                <div className="h-60 overflow-hidden rounded-t-xl relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src="/public/images/a02a2e879a7d87fcdfed1d320adb21ce.jpg"
                    alt="Camper"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="py-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    Camper
                  </h3>
                </div>
              </div>

              <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="h-60 overflow-hidden rounded-t-xl relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                    alt="Hotel Booking"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="py-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    Hotel Booking
                  </h3>
                </div>
              </div>

              <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="h-60 overflow-hidden rounded-t-xl relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80"
                    alt="Winery"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="py-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    Winery
                  </h3>
                </div>
              </div>
              <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="h-60 overflow-hidden rounded-t-xl relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src="/public/images/40a4f9fc47cc41753a208949499769ac.jpg"
                    alt="Hotel Booking"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="py-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    Museam
                  </h3>
                </div>
              </div>
              <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="h-60 overflow-hidden rounded-t-xl relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src="/public/images/9a0721d2ac7d73aeadb94bbb9e5b31d1.jpg"
                    alt="Hotel Booking"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="py-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    Golf Club
                  </h3>
                </div>
              </div>
              <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="h-60 overflow-hidden rounded-t-xl relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src="/public/images/662da654e2b1e1c0834091236c25152a.jpg"
                    alt="Hotel Booking"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="py-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    Hiking
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="py-24 bg-blue-50/20 overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-xl shadow-2xl bg-white p-2 transform hover:scale-[1.02] transition-transform duration-500">
                <img
                  src="/public/images/6b83d7b672f55f0ce2d2dd3073ab2a90.jpg"
                  alt="Booking System Dashboard"
                  className="rounded-lg w-full h-auto object-cover border border-gray-100"
                />
              </div>
            </div>

            <div>
              <span className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-2 block">
                Built For The Best
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Tour Booking & <br /> Hotel Booking
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Travel Tour is a premium responsive WordPress theme that comes
                with the most complete tour management system. This theme is
                especially designed for travel agency, hotel & resort websites.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#tour-features"
                  className="px-8 py-4 bg-[#4DA8DA] hover:bg-[#3a92c4] text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-blue-500/30 flex items-center gap-2"
                >
                  Tour Features
                  <span className="text-xl">&rarr;</span>
                </a>

                <a
                  href="#hotel-features"
                  className="px-8 py-4 bg-slate-700 hover:bg-slate-800 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-slate-700/30 flex items-center gap-2"
                >
                  Hotel Features
                  <span className="text-xl">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white overflow-hidden relative">
        <div className="absolute bottom-0 right-0 translate-y-1/3 select-none pointer-events-none z-0">
          <span className="text-[10rem] md:text-[14rem] font-bold text-gray-50 opacity-60 leading-none">
            Membership
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Manage Your Bookings with Dashboard
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Allow customers to create an account on your website and access
                to the dashboard to manage their bookings and profile easily.
              </p>

              <ul className="space-y-5 mb-10">
                {[
                  "View booking history",
                  "View invoice",
                  "Write reviews",
                  "Wish List (For Tour only)",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-gray-900 flex items-center justify-center">
                      <svg
                        className="w-3.5 h-3.5 text-gray-900 font-bold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-xl text-gray-800 font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#walkthrough"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#4DA8DA] hover:bg-[#3a92c4] text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-blue-500/30"
              >
                JOIN
                <span className="text-xl">&rarr;</span>
              </a>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="rounded-xl shadow-2xl overflow-hidden border border-gray-100 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1000&q=80"
                  alt="Dashboard Interface"
                  className="w-full h-auto object-cover opacity-90"
                />
              </div>

              <div className="absolute -bottom-12 -left-8 md:-left-12 bg-white p-6 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-50 w-64 animate-bounce-slow hidden sm:block">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors">
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    <span className="font-semibold text-sm">Edit Profile</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors">
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    <span className="font-semibold text-sm">
                      Change Password
                    </span>
                  </div>

                  <div className="h-px bg-gray-100 my-2"></div>

                  <div className="text-lg font-bold text-gray-800 mb-2">
                    Room Booking
                  </div>
                  <div className="flex items-center gap-3 text-blue-500 cursor-pointer">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    <span className="font-semibold text-sm">My Bookings</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="font-semibold text-sm">Invoices</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="rounded-xl shadow-2xl overflow-hidden border border-gray-200 bg-white">
                <img
                  src="/public/images/photo-1551288049-bebda4e38f71.jpg"
                  alt="Admin Dashboard Table"
                  className="w-full h-auto object-cover opacity-95 hover:scale-[1.01] transition-transform duration-500"
                />
              </div>

              <div className="absolute -bottom-10 -right-4 md:-right-10 bg-white p-5 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.1)] border border-gray-100 w-72 animate-bounce-slow hidden sm:block">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider">
                  Order
                </h4>

                <div className="bg-gray-50 rounded-lg p-3 mb-3 border border-gray-100">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-blue-600 font-bold text-sm">
                      #6124
                    </span>
                    <span className="text-xs text-gray-400">June 4, 2022</span>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">
                    Dubai - All Stunning Places
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3 border border-gray-100">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-blue-600 font-bold text-sm">
                      #6123
                    </span>
                    <span className="text-xs text-gray-400">June 4, 2022</span>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">
                    Switzerland - 7 Days in Zurich
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Admin Dashboard
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Admin can easily manage bookings from the backend.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "View booking history",
                  "Approve or decline bookings",
                  "Manual edit booking details and manual add bookings",
                  "Export bookings in CSV format",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="mt-1">
                      <svg
                        className="w-5 h-5 text-gray-900"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-lg text-gray-700 font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#admin-walkthrough"
                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-800 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-slate-700/30"
              >
                LOGIN
                <span className="text-xl">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-alice-blue relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0">
          <svg
            className="relative block w-[calc(100%+1.3px)] h-[150px]"
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-white"
            ></path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center mb-20 relative">
            <div className="w-px h-16 bg-blue-500 absolute -top-20"></div>

            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[5rem] md:text-[9rem] font-bold text-gray-100 opacity-80 select-none pointer-events-none whitespace-nowrap z-0">
              Features
            </span>

            <h2 className="relative z-10 text-3xl md:text-4xl font-semibold text-gray-900 mt-2">
              Some Booking Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 16l2 2 2-2M8 8l-2-2-2 2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Multi Currency
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can create multi-currency options. You can also set the
                fixed rate that you want or let it change automatically.
              </p>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 11c.85 0 1.5.5 1.5 1.5S12.85 14 12 14s-1.5-.5-1.5-1.5.65-1.5 1.5-1.5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 8h4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Online Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                TravelTour comes with Paypal and Credit Card(Stripe, Authorize)
                built-in payments.
              </p>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <svg
                  className="w-12 h-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Offline Payment
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                You can also provide offline payment to customers with the
                ability to submit payment receipts from the user backend.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              And much more...
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              If you want to learn more about in-depth features, check the link
              below
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer">
              <div className="absolute inset-0">
                <img
                  src="/public/images/89ef5768ada38b95bdd077e38b74af0f.jpg"
                  alt="City Street"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors"></div>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
                  In Depth <span className="font-extrabold">Tour</span> Features
                </h3>
                <a
                  href="#tour-features-depth"
                  className="inline-block px-8 py-3 bg-[#4DA8DA] hover:bg-[#3a92c4] text-white font-semibold rounded-md transition-colors shadow-lg"
                >
                  View Features
                </a>
              </div>
            </div>

            <div className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer">
              <div className="absolute inset-0">
                <img
                  src="/public/images/c04a1acfe19d254437bce244f127dc44.jpg"
                  alt="Hotel Room"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors"></div>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
                  In Depth <span className="font-extrabold">Hotel</span>{" "}
                  Features
                </h3>
                <a
                  href="#hotel-features-depth"
                  className="inline-block px-8 py-3 bg-[#4DA8DA] hover:bg-[#3a92c4] text-white font-semibold rounded-md transition-colors shadow-lg"
                >
                  View Features
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Trusted by 200,000+ <br />
                Customers
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                We are in this business for more than ten years. Customers
                satisfied with reliable & excellent customer support. This is
                the main reason why customers keep coming back to us and put
                trust in our products.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                And most importantly, we will never abandon our customers.
              </p>

              <a
                href="#buy"
                className="inline-block px-10 py-4 bg-[#4DA8DA] hover:bg-[#3a92c4] text-white font-bold rounded-lg transition-colors shadow-lg shadow-blue-500/30"
              >
                Buy TravelTour
              </a>
            </div>

            <div className="relative">
              <div className="ml-auto w-[85%] rounded-lg shadow-2xl overflow-hidden relative z-0">
                <img
                  src="/public/images/1f032d2b0c99fd6a557cbd5f544b28fe.jpg"
                  alt="Happy Customer"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[55%] z-10 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden border-4 border-white">
                <img
                  src="/public/images/photo-1551288049-bebda4e38f71.jpg"
                  alt="Support Interface"
                  className="w-full h-auto object-cover bg-gray-100"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <svg
              className="w-16 h-16"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="purpleGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#a855f7" /> {/* Purple-500 */}
                  <stop offset="100%" stopColor="#6366f1" /> {/* Indigo-500 */}
                </linearGradient>
              </defs>
              <path
                d="M8 12C8 9.79086 9.79086 8 12 8H52C54.2091 8 56 9.79086 56 12V52C56 54.2091 54.2091 56 52 56H12C9.79086 56 8 54.2091 8 52V12Z"
                stroke="url(#purpleGradient)"
                strokeWidth="2"
              />
              <path
                d="M16 20H48M16 28H48M16 36H32"
                stroke="url(#purpleGradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect
                x="36"
                y="32"
                width="12"
                height="12"
                rx="1"
                stroke="url(#purpleGradient)"
                strokeWidth="2"
              />
            </svg>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Join with Amazing Travel
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-16">
            SriLankan Airlines' Business Class offers a comfortable travel
            experience with flat-bed seats on long-haul flights, personal
            15.4-inch entertainment screens, and in-flight dining with
            traditional and international options. Amenities include a pillow
            and blanket, a toiletries kit, and access to airport lounges for
            eligible passengers.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white p-4 rounded-2xl shadow-2xl shadow-purple-100/50 overflow-hidden relative">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dSMpdLXfgEQ"
                title="Page Builder Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#103460] relative overflow-hidden text-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-full pointer-events-none opacity-10">
          <div className="absolute top-[-50%] left-0 w-full h-[200%] border-[50px] border-white rounded-[100%]"></div>
          <div className="absolute top-[-30%] left-[10%] w-[80%] h-[160%] border-[30px] border-white rounded-[100%]"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
              Save another $100+
            </h2>
            <p className="text-blue-200 text-lg mb-10">
              Unlock premium value with our all-inclusive package. By choosing
              our theme, you get exclusive access to top-tier plugins like
              Revolution Slider and LightGallery at absolutely no extra cost.
              Enhance your visual storytelling and create stunning, dynamic
              presentations while keeping over $100 in your pocket.
            </p>

            <div className="flex justify-center items-center gap-6">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center transform hover:scale-110 transition-transform cursor-pointer">
                <img
                  src="/public/images/voyaz.png"
                  alt="Hotel Room"
                  className="px-2 py-3"
                />
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold mb-12">
              Join with our major partners
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/public/images/a029df5a1ab3dd2c2a5ddabbe56939e0.jpg"
                    alt="Hotel Room"
                    className="px-2 py-3"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">BOC</h4>
                  <p className="text-sm text-blue-200 italic">Bank Of Ceylon</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/public/images/PB__New_LOGO_Pride-of-the-Nation.jpg"
                    alt="Hotel Room"
                    className="px-2 py-3"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Peoples Bank</h4>
                  <p className="text-sm text-blue-200 italic">Peoples Bank</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/public/images/1865a0aaec2a04554bb0e375dc1006f1.jpg"
                    alt="Hotel Room"
                    className="px-3 py-3"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Commercial Bank</h4>
                  <p className="text-sm text-blue-200 italic">
                    Commercial Bank
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/public/images/sampath-bank-plc-logo-png_seeklogo-335229.png"
                    alt="Hotel Room"
                    className="px-3 py-3"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Sampath Bank</h4>
                  <p className="text-sm text-blue-200 italic">Sampath Bank</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/public/images/images.png"
                    alt="Hotel Room"
                    className="px-3 py-3"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">LOLC</h4>
                  <p className="text-sm text-blue-200 italic">LOLC</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/public/images/download (11).png"
                    alt="Hotel Room"
                    className="px-3 py-3"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Selan Bank</h4>
                  <p className="text-sm text-blue-200 italic">Selan Bank</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Us?
            </h2>

            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col items-center text-center">
              <div className="mb-6 text-gray-700 group-hover:text-blue-600 transition-colors">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                Best Price Guarantee
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Best Price Guarantee
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col items-center text-center">
              <div className="mb-6 text-gray-700 group-hover:text-blue-600 transition-colors">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                Easy & Fast Booking
              </h3>
              <p className="text-gray-500 text-sm mt-2">
               Easy & Fast Booking
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col items-center text-center">
              <div className="mb-6 text-gray-700 group-hover:text-blue-600 transition-colors">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                24/7 Customer Support
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                 24/7 Customer Support
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col items-center text-center">
              <div className="mb-6 text-gray-700 group-hover:text-blue-600 transition-colors">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                100% Secure Payments
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                 100% Secure Payments
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col items-center text-center">
              <div className="mb-6 text-gray-700 group-hover:text-blue-600 transition-colors">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                Handpicked Destinations
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                 Handpicked Destinations
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col items-center text-center">
              <div className="mb-6 text-gray-700 group-hover:text-blue-600 transition-colors">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 21v-8a2 2 0 012-2h14a2 2 0 012 2v8M3 21h18M5 21v-8a2 2 0 00-2-2h14a2 2 0 00-2 2v8m-4-15v4m0 0l-4-4m4 4l4-4"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                Expert Local Guides
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                 Expert Local Guides
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <svg
                className="w-24 h-24 text-gray-200 fill-current"
                viewBox="0 0 24 24"
              >
                
              </svg>
            </div>

            <div className="flex-1 text-center md:text-left">
              <blockquote className="text-xl md:text-2xl font-medium text-[#1e3a5f] leading-relaxed mb-10">
                To curate the extraordinary We open doors to hidden gems and
                exclusive experiences, redefining luxury travel through
                personalized service and uncompromised quality for the
                discerning voyager.
              </blockquote>

              <div className="flex flex-col items-center md:items-start">
                <cite className="not-italic font-bold text-gray-900 text-lg mb-1">
                  Voyaz
                </cite>
                <span className="text-gray-500 text-sm mb-4">
                  GoodLayers for our Customers
                </span>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#103460]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a
              href="#support"
              className="px-10 py-4 rounded-full border-2 border-white text-white font-bold text-lg transition-all duration-300 hover:bg-white hover:text-[#103460]"
            >
              Explore Now
            </a>

            <a
              href="#documentation"
              className="px-10 py-4 rounded-full border-2 border-white text-white font-bold text-lg transition-all duration-300 hover:bg-white hover:text-[#103460]"
            >
              Plan My Trip
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 bottom-0 w-64 opacity-30 pointer-events-none hidden md:block">
          <svg width="100%" height="100%">
            <pattern
              id="dotPattern"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="2"
                cy="2"
                r="1.5"
                className="text-gray-400"
                fill="currentColor"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dotPattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex flex-col sm:flex-row items-start gap-6 max-w-4xl">
              <div className="flex-shrink-0 pt-2">
                <svg
                  width="70"
                  height="70"
                  viewBox="0 0 70 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M25 10H50C52.7614 10 55 12.2386 55 15V35C55 37.7614 52.7614 40 50 40H45L38 48V40H25C22.2386 40 20 37.7614 20 35V15C20 12.2386 22.2386 10 25 10Z"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="white"
                  />
                  <text
                    x="37.5"
                    y="32"
                    fontFamily="sans-serif"
                    fontSize="18"
                    fontWeight="bold"
                    fill="#8b5cf6"
                    textAnchor="middle"
                  >
                    ?
                  </text>

                  <path
                    d="M10 25H35C37.7614 25 40 27.2386 40 30V50C40 52.7614 37.7614 55 35 55H20L12 62V55H10C7.23858 55 5 52.7614 5 50V30C5 27.2386 7.23858 25 10 25Z"
                    stroke="#3b82f6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="white"
                  />
                  <circle cx="16" cy="40" r="1.5" fill="#3b82f6" />
                  <circle cx="22.5" cy="40" r="1.5" fill="#3b82f6" />
                  <circle cx="29" cy="40" r="1.5" fill="#3b82f6" />
                </svg>
              </div>

              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
                  Have Any Questions?
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  If you are not sure if this theme fit for you or not, or if
                  you can’t find any required features, feel free to ask us
                  first. We are pleased to talk to you.
                </p>
              </div>
            </div>

            <div className="flex-shrink-0">
              <a
                href="#ask-us"
                className="inline-block bg-black text-white font-bold text-lg px-12 py-4 rounded-full shadow-lg hover:bg-gray-800 transform hover:scale-105 transition-all duration-300"
              >
                Ask Us!
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-zinc-800 mt-6">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
          <div>
            <img
              src="/public/images/voyaz.png"
              alt="Hotel Room"
              className="w-60 h-30"
            />
            <p className="mt-2 text-sm">+94123456789</p>
            <p className="mt-2 text-sm">+94987654321</p>
            <p className="mt-2 text-sm">01122334455</p>
            <p className="mt-2 text-sm">voyaztravel@gmail.com</p>
            <p className="mt-2 text-sm">No 50 Bigsity,Walipanna</p>
          </div>
          <div>
            <h4 className="font-semibold">Quick links</h4>
            <nav className="mt-2 flex flex-col">
              <a href="#" className="py-1 text-sm">
                Home
              </a>
              <a href="#" className="py-1 text-sm">
                Travel Packages
              </a>
              <a href="#" className="py-1 text-sm">
                Destination
              </a>
              <a href="#" className="py-1 text-sm">
                Blogs
              </a>
              <a href="#" className="py-1 text-sm">
                Attractions and Experiences
              </a>
              <a href="#" className="py-1 text-sm">
                About Us
              </a>
              <a href="#" className="py-1 text-sm">
                Contact Us
              </a>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold">Newsletter</h4>
            <nav className="mt-2 flex flex-col">
              <p className="mt-2 text-sm">I agree to all terms and policies</p>
            </nav>
          </div>
        </div>
        <div className="text-center text-sm text-slate-400 py-6">
          © {new Date().getFullYear()} Voyaz Travel. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
