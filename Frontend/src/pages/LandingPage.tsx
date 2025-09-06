import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Calendar,
  FileText,
  Heart,
  Users,
  ChevronRight,
  Clock,
  MapPin,
  CheckCircle,
  Search,
  Star,
  Phone,
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white px-4 py-4 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Heart className="mr-2 h-6 w-6 text-primary" />
            <span className="text-xl font-bold">MediBook</span>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Home
            </a>
            <a
              href="#services"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Services
            </a>
            <a
              href="#how-it-works"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              How It Works
            </a>
            <a
              href="#specialists"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Specialists
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={() => navigate("/signin")}
              className="hidden sm:flex"
            >
              Sign In
            </Button>
            <Button
              onClick={() => navigate("/signup")}
              className="bg-primary hover:bg-primary/90"
            >
              Register
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-background to-gray-100 relative overflow-hidden">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Find And Book Medical Services Anytime With{" "}
              <span className="text-primary">MediBook</span>
            </h1>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
              A comprehensive platform designed for modern hospitals and
              patients to streamline appointments and enhance healthcare
              experience.
            </p>

            <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col sm:flex-row items-stretch mb-10 max-w-2xl mx-auto">
              <div className="flex items-center border-r pr-4 mb-4 sm:mb-0">
                <MapPin className="text-primary mr-2 h-5 w-5" />
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <select className="bg-transparent text-sm font-medium focus:outline-none">
                    <option>Select your city</option>
                    <option>New York</option>
                    <option>Los Angeles</option>
                    <option>Chicago</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center px-4 flex-1">
                <Search className="text-primary mr-2 h-5 w-5" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Search Doctor</p>
                  <input
                    type="text"
                    placeholder="Doctor name or specialty"
                    className="bg-transparent w-full text-sm font-medium focus:outline-none"
                  />
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90 whitespace-nowrap">
                Find Doctor
              </Button>
            </div>
          </div>
        </div>

        {/* Floating shapes */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-orange-200 rounded-full opacity-50"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-blue-200 rounded-full opacity-50"></div>
        <div className="absolute top-1/3 left-1/4 w-12 h-12 bg-green-200 rounded-full opacity-30"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-40"></div>
      </section>

      {/* Service Categories */}
      <section id="services" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Medical Services</h2>
            <p className="text-gray-600 mt-2">
              Discover the right healthcare service for your needs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {serviceCategories.map((category, index) => (
              <div
                key={index}
                className="service-card rounded-2xl p-6 text-center cursor-pointer transform hover:scale-105 transition-transform"
                style={{
                  backgroundColor: category.bgColor,
                  backgroundImage: `radial-gradient(circle at 90% 10%, ${category.highlightColor}, transparent 40%)`,
                }}
              >
                <div className="bg-white rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-3 shadow-md">
                  {category.icon}
                </div>
                <h3 className="font-semibold">{category.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">
              How Our Services Booking System Works
            </h2>
            <p className="text-gray-600 mt-2">
              Simple steps to book your medical appointments
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <img
                src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Medical booking process"
                className="rounded-xl shadow-lg"
              />
            </div>

            <div className="md:w-1/2 md:pl-12 space-y-8">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className="flex">
                  <div className="mr-6">
                    <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center text-primary">
                      {step.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Specialists */}
      <section id="specialists" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Our Top Medical Specialists</h2>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                View All
              </Button>
              <div className="flex space-x-1">
                <Button variant="outline" size="icon" className="rounded-full">
                  <ChevronRight className="h-4 w-4 rotate-180" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {topSpecialists.map((doctor, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-medium text-gray-500 mb-1">
                    {doctor.specialty}
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{doctor.name}</h3>
                  <div className="flex items-center mb-3">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-700 ml-1">
                      {doctor.rating}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      ({doctor.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-lg font-bold text-primary">
                        ${doctor.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through ml-1">
                        ${doctor.oldPrice}
                      </span>
                    </div>
                    <Button size="sm">Book Now</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hospitals */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Top Featured Hospitals</h2>
            <p className="text-gray-300 mt-2">
              Partner institutions providing excellent healthcare services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHospitals.map((hospital, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-700 transition-colors"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-700 flex items-center justify-center">
                  <hospital.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-1">{hospital.name}</h3>
                <p className="text-gray-400 text-sm mb-3">
                  {hospital.specialty}
                </p>
                <div className="flex justify-center items-center mb-3">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-gray-400 text-sm">
                    {hospital.location}
                  </span>
                </div>
                <div className="flex justify-center items-center space-x-2 mb-4">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm">
                    {hospital.rating} ({hospital.reviews})
                  </span>
                </div>
                <Button size="sm" className="w-full" variant="outline">
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900 rounded-xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Doctor consultation"
                className="w-full h-full object-cover absolute opacity-50"
              />
              <div className="p-8 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Are You Looking For
                  <br />A Doctor?
                </h3>
                <Button className="mt-4">Find Doctors</Button>
              </div>
            </div>

            <div className="bg-gray-900 rounded-xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Hospital service"
                className="w-full h-full object-cover absolute opacity-50"
              />
              <div className="p-8 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Are You Looking For
                  <br />A Hospital?
                </h3>
                <Button className="mt-4">Find Hospitals</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-white py-16 px-4 border-t">
        <div className="container mx-auto">
          <div className="flex justify-center mb-8">
            <div className="flex items-center">
              <Heart className="mr-2 h-6 w-6 text-primary" />
              <span className="text-xl font-bold">MediBook</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold mb-4">About</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    News & Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Complaints
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Find a Doctor
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Book Appointment
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Health Checkup
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-primary">
                    Hospital Registration
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">
                    123 Healthcare Ave, Medical District, CA 90210
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-primary mr-2" />
                  <span className="text-gray-600">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center">
                  <a
                    href="mailto:contact@MediBook.com"
                    className="flex items-center text-gray-600 hover:text-primary"
                  >
                    <Activity className="h-5 w-5 text-primary mr-2" />
                    contact@MediBook.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 text-center">
            <p className="text-gray-600">
              © 2024 MediBook. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Sample data
const serviceCategories = [
  {
    title: "General Physician",
    icon: <Activity className="w-8 h-8 text-primary" />,
    bgColor: "#FFF0E8",
    highlightColor: "#FFD9C0",
  },
  {
    title: "Cardiology",
    icon: <Heart className="w-8 h-8 text-primary" />,
    bgColor: "#FFE8E8",
    highlightColor: "#FFCACA",
  },
  {
    title: "Pediatrics",
    icon: <Users className="w-8 h-8 text-primary" />,
    bgColor: "#E8F8FF",
    highlightColor: "#C0E8FF",
  },
  {
    title: "Neurology",
    icon: <Activity className="w-8 h-8 text-primary" />,
    bgColor: "#EEE6FF",
    highlightColor: "#D9C7FF",
  },
  {
    title: "Orthopedics",
    icon: <Activity className="w-8 h-8 text-primary" />,
    bgColor: "#E8FFF4",
    highlightColor: "#C0FFE0",
  },
];

const howItWorksSteps = [
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Set Your Location",
    description:
      "Choose your location to find doctors and hospitals near you for convenient healthcare access.",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "Find Medical Services",
    description:
      "Search for doctors, specialists, or hospitals based on your specific healthcare needs.",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Book Your Appointment",
    description:
      "Select a convenient time slot and book your appointment with your chosen healthcare provider.",
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    title: "Get Confirmation",
    description:
      "Receive instant confirmation and reminders for your upcoming medical appointments.",
  },
];

const topSpecialists = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: "4.9",
    reviews: 124,
    price: 150,
    oldPrice: 200,
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: "4.8",
    reviews: 98,
    price: 180,
    oldPrice: 220,
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrician",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: "4.7",
    reviews: 156,
    price: 130,
    oldPrice: 170,
  },
  {
    name: "Dr. David Thompson",
    specialty: "Orthopedic Surgeon",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: "4.9",
    reviews: 201,
    price: 200,
    oldPrice: 250,
  },
];

const featuredHospitals = [
  {
    name: "Heart and Care Center",
    specialty: "Cardiology Specialist",
    location: "New York, USA",
    icon: Heart,
    rating: "4.9",
    reviews: "1.2k",
  },
  {
    name: "Neuro Health Institute",
    specialty: "Neurology Specialist",
    location: "Chicago, USA",
    icon: Activity,
    rating: "4.7",
    reviews: "856",
  },
  {
    name: "Family Care Hospital",
    specialty: "General Healthcare",
    location: "Los Angeles, USA",
    icon: Users,
    rating: "4.8",
    reviews: "1.5k",
  },
  {
    name: "Advanced Medical Center",
    specialty: "Specialized Care",
    location: "Boston, USA",
    icon: Activity,
    rating: "4.9",
    reviews: "2.3k",
  },
];

export default LandingPage;
