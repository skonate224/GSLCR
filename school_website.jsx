import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SchoolWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-blue-800 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">Greenfield Academy</h1>
          <nav className="space-x-6 hidden md:flex">
            <a href="#about" className="hover:text-yellow-300">About</a>
            <a href="#academics" className="hover:text-yellow-300">Academics</a>
            <a href="#admissions" className="hover:text-yellow-300">Admissions</a>
            <a href="#news" className="hover:text-yellow-300">News</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </nav>
          <Button className="bg-yellow-400 text-black rounded-xl">Apply Now</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-cover bg-center h-[60vh] flex items-center justify-center text-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1588075592446-265fd1f2a5bc?auto=format&fit=crop&w=1600&q=80')" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <h2 className="text-4xl md:text-6xl font-bold">Welcome to Greenfield Academy</h2>
          <p className="mt-4 text-lg md:text-xl">Where Education Meets Excellence</p>
          <Button className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-xl">Explore Programs</Button>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>
        <p className="text-center max-w-3xl mx-auto text-lg">Greenfield Academy is dedicated to nurturing young minds through academic excellence, character building, and creative exploration. We strive to create a supportive environment where students grow intellectually and socially.</p>
      </section>

      {/* Academics Section */}
      <section id="academics" className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Academics</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Elementary", "Middle School", "High School"].map((level, i) => (
              <Card key={i} className="rounded-2xl shadow-md">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-4">{level}</h3>
                  <p>Comprehensive {level.toLowerCase()} program fostering growth, learning, and leadership.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Admissions</h2>
        <p className="text-center max-w-2xl mx-auto mb-6">Join our vibrant community of learners. Applications are open for the upcoming academic year. Click below to start your journey with us!</p>
        <div className="flex justify-center">
          <Button className="bg-blue-800 text-white px-8 py-3 rounded-xl">Apply Now</Button>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Latest News</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <Card key={n} className="rounded-2xl shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">News Title {n}</h3>
                  <p className="text-gray-600">Brief description of the school event or announcement goes here.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Our Location</h3>
            <p>123 Greenfield Ave<br/>Springfield, TX 75000<br/>Phone: (123) 456-7890<br/>Email: info@greenfieldacademy.edu</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Send a Message</h3>
            <form className="grid gap-4">
              <input type="text" placeholder="Your Name" className="border rounded-xl p-3"/>
              <input type="email" placeholder="Your Email" className="border rounded-xl p-3"/>
              <textarea placeholder="Your Message" rows="4" className="border rounded-xl p-3"></textarea>
              <Button className="bg-blue-800 text-white rounded-xl">Submit</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white text-center p-6 mt-12">
        <p>&copy; {new Date().getFullYear()} Greenfield Academy. All rights reserved.</p>
      </footer>
    </div>
  );
}
