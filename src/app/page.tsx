"use client";

import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen bg-blue-50 text-gray-900">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold">JobConnect</h1>
          <nav className="space-x-4">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#features" className="hover:underline">Features</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Home */}
      <section id="home" className="h-[40vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-extrabold text-blue-700">Find Your Dream Job</h2>
        <p className="mt-2 text-white bg-blue-600 px-4 py-2 rounded-lg">
          Connecting employers with top talent worldwide.
        </p>
      </section>

      {/* Features */}
      <section id="features" className="max-w-4xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-extrabold text-center text-blue-700 mb-6">Key Features</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border-2 border-blue-500 p-5 rounded-lg bg-white shadow">
            <p className="text-center font-semibold">Easy Job Search</p>
          </div>
          <div className="border-2 border-blue-500 p-5 rounded-lg bg-white shadow">
            <p className="text-center font-semibold">Employer Dashboard</p>
          </div>
          <div className="border-2 border-blue-500 p-5 rounded-lg bg-white shadow">
            <p className="text-center font-semibold">Quick Apply System</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-10 text-center">
        <h3 className="text-2xl font-extrabold text-blue-700 mb-4">Contact Us</h3>
        <p className="text-gray-700">📧 jobs@jobconnect.com | 📞 +92 300 1234567</p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-4 text-center text-sm">
        © {new Date().getFullYear()} JobConnect. All Rights Reserved.
      </footer>

      {/* Floating Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <a
          href="#contact"
          className="bg-blue-600 text-white p-3 rounded-full shadow hover:bg-blue-700"
        >
          ✉
        </a>
        <a
          href="tel:+923001234567"
          className="bg-green-500 text-white p-3 rounded-full shadow hover:bg-green-600"
        >
          ☎
        </a>
      </div>
    </div>
  );
}
