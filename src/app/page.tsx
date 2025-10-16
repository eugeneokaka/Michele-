"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Page() {
  const projects = [
    {
      title: "GeoLocator",
      description:
        "A modern web tool for real-time geolocation tracking with fast map rendering and intuitive UI.",
      link: "https://geo-rosy.vercel.app/",
      image: "/geo.png",
    },
    {
      title: "Healthcare System",
      description:
        "A patient and clinic management platform built to improve workflow and ensure data accuracy.",
      link: "https://care.eugenetech.me/",
      image: "/care.png",
    },
  ];

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <main className="bg-white text-gray-900 min-h-screen antialiased">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="text-sm font-semibold tracking-wide">Michele Ngina</div>
        <nav className="hidden md:flex gap-8 text-sm text-gray-600">
          <a href="#about" className="hover:text-gray-900">
            About
          </a>
          <a href="#work" className="hover:text-gray-900">
            Work
          </a>
          <a href="#contact" className="hover:text-gray-900">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs text-gray-500 mb-3">
            Full-Stack Developer | Designer
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Hi, I’m Michele Ngina
          </h1>
          <p className="text-sm text-gray-600 mb-6 max-w-md">
            A passionate full-stack developer dedicated to building elegant,
            high-performance web apps with clean design and seamless user
            experiences.
          </p>
          <div className="flex gap-4 items-center">
            <a href="#work">
              <Button className="bg-black text-white">See my work</Button>
            </a>
            <a href="#contact">
              <Button variant="outline">Get in touch</Button>
            </a>
          </div>

          {/* Partners Row */}
          <div className="mt-10 border-t pt-8 flex gap-8 items-center text-gray-500 text-sm">
            <span className="opacity-60">Bē</span>
            <span className="opacity-60">Google</span>
            <span className="opacity-60">Apple</span>
            <span className="opacity-60">Dribbble</span>
            <span className="opacity-60">Awwwards</span>
          </div>
        </motion.div>

        {/* Hero Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute -top-6 -right-6 w-44 h-44 rounded-full bg-yellow-200 flex items-center justify-center shadow-inner">
              <div className="w-28 h-28 rounded-full bg-pink-300 rotate-6" />
            </div>
            <div className="absolute -left-6 top-8 w-28 h-28 rounded-full bg-emerald-600/90 flex items-center justify-center" />
            <div className="absolute left-12 bottom-6 w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-600 leading-relaxed max-w-2xl">
          I’m a self-driven full-stack developer with a focus on simplicity and
          performance. I specialize in crafting interactive web apps with modern
          tools like <b>Next.js</b>, <b>TypeScript</b>, and <b>Prisma</b>.
          Outside of coding, I enjoy UI design and exploring ways to make
          technology more human-friendly.
        </p>
      </section>

      {/* Work Section */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-center mb-8">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((p) => (
            <motion.a
              key={p.title}
              whileHover={{ scale: 1.02 }}
              className="block"
              href={p.link}
              target="_blank"
              rel="noreferrer"
            >
              <div className="w-full h-56 bg-gray-100 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="text-lg font-medium">{p.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{p.description}</p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Let’s build something great
            </h2>
            <p className="text-gray-600 mb-6">
              I’m open to freelance opportunities, collaborations, or full-time
              roles. If you have a project or idea in mind, I’d love to hear
              about it.
            </p>

            <div className="space-y-3 text-gray-700">
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gray-700" />
                <span className="font-medium">+254 792 061534</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-700" />
                <span className="font-medium">michele@example.com</span>
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="https://github.com/michele"
                aria-label="github"
                className="text-gray-600 hover:text-gray-900"
              >
                <Github />
              </a>
              <a
                href="https://linkedin.com/in/michele"
                aria-label="linkedin"
                className="text-gray-600 hover:text-gray-900"
              >
                <Linkedin />
              </a>
            </div>
          </div>

          <Card className="border border-gray-100 bg-white">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <Textarea
                  placeholder="Type your message here"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={6}
                  required
                />
                <div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Sending..." : "Submit"}
                  </Button>
                  {sent && (
                    <p className="mt-2 text-sm text-green-600">
                      ✅ Message sent!
                    </p>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-500 flex justify-between">
          <div>© {new Date().getFullYear()} Michele Ngina</div>
          <div>Built with Next.js + shadcn</div>
        </div>
      </footer>
    </main>
  );
}
