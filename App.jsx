// App.js - Final Version with Images
import React from "react";
import "./styles.css";

// ----- Dummy Data -----
const categories = [
  { id: 1, title: "Development", icon: "💻" },
  { id: 2, title: "Business", icon: "📈" },
  { id: 3, title: "Finance & Accounting", icon: "💰" },
  { id: 4, title: "IT & Software", icon: "🖥️" },
  { id: 5, title: "Office Productivity", icon: "📊" },
  { id: 6, title: "Personal Development", icon: "🧠" },
];

const featuredCourses = [
  {
    id: 1,
    title: "Complete React Developer",
    rating: 4.8,
    students: "120,000",
    price: "$249.99",
    image:
      "https://images.unsplash.com/photo-1590608897129-79c3d3ef1262?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 2,
    title: "Python Bootcamp",
    rating: 4.7,
    students: "210,000",
    price: "$199.99",
    image:
      "https://images.unsplash.com/photo-1581091215364-13e3d89c6d64?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 3,
    title: "Machine Learning A-Z",
    rating: 4.6,
    students: "180,000",
    price: "$299.99",
    image:
      "https://images.unsplash.com/photo-1581090700221-0a4177e1b82b?auto=format&fit=crop&w=200&q=80",
  },
];

const popularCourses = [
  { id: 11, title: "JavaScript Essentials", hours: "8h", students: "95,000" },
  { id: 12, title: "Docker & Kubernetes", hours: "10h", students: "40,000" },
  {
    id: 13,
    title: "AWS Certified Practitioner",
    hours: "15h",
    students: "72,000",
  },
];

const trustedCompanies = [
  {
    id: 1,
    name: "Nasdaq",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/NASDAQ_Logo.svg",
  },
  {
    id: 2,
    name: "Volkswagen",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Volkswagen_logo_2019.png",
  },
  {
    id: 3,
    name: "Box",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/55/Box_Logo.png",
  },
  {
    id: 4,
    name: "NetApp",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/NetApp_logo.svg",
  },
  {
    id: 5,
    name: "Eventbrite",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Eventbrite_logo.svg",
  },
  {
    id: 6,
    name: "TCS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/26/Tata_Consultancy_Services_Logo.svg",
  },
];

// ----- Components -----
const Navbar = () => (
  <header className="navbar">
    <div className="nav-left">
      <div className="logo">Desync Learning</div>
    </div>
    <div className="nav-right">
      <button className="btn">Sign in</button>
      <button className="btn btn-primary">Sign up</button>
    </div>
  </header>
);

const Hero = () => (
  <section className="hero">
    <div className="hero-left">
      <h1>Learn anything. Build everything.</h1>
      <p>
        Build your career with in-demand skills. Join millions of learners
        worldwide.
      </p>
      <div className="hero-actions">
        <button className="btn btn-primary">Get started</button>
        <button className="btn">Browse</button>
      </div>
    </div>
    <div className="hero-right">
      <img
        src="https://images.unsplash.com/photo-1581091215364-13e3d89c6d64?auto=format&fit=crop&w=600&q=80"
        alt="Hero"
      />
    </div>
  </section>
);

const Categories = () => (
  <section className="categories-section">
    <h3>Explore popular categories</h3>
    <div className="categories-grid">
      {categories.map((c) => (
        <div key={c.id} className="category-card">
          <div className="category-icon">{c.icon}</div>
          <div className="category-title">{c.title}</div>
          <div className="category-desc">
            {Math.floor(Math.random() * 500) + 50} courses
          </div>
        </div>
      ))}
    </div>
  </section>
);

const FeaturedCourses = () => (
  <section className="featured">
    <h3>Featured Courses</h3>
    <div className="courses-grid">
      {featuredCourses.map((course) => (
        <div className="course-card" key={course.id}>
          <img src={course.image} alt={course.title} />
          <div className="course-title">{course.title}</div>
          <div className="course-meta">
            {course.rating} • {course.students} students
          </div>
          <div className="price">{course.price}</div>
        </div>
      ))}
    </div>
  </section>
);

const Popular = () => (
  <section className="popular">
    <h3>Popular topics</h3>
    <div className="popular-list">
      {popularCourses.map((p) => (
        <div className="popular-card" key={p.id}>
          <div className="popular-title">{p.title}</div>
          <div className="popular-meta">
            {p.hours} • {p.students} students
          </div>
        </div>
      ))}
    </div>
  </section>
);

const TrustedCompanies = () => (
  <section className="trusted">
    <h3>Trusted by companies of all sizes</h3>
    <div className="company-logos">
      {trustedCompanies.map((c) => (
        <img key={c.id} src={c.logo} alt={c.name} className="company-logo" />
      ))}
    </div>
  </section>
);

// ----- App -----
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedCourses />
      <Popular />
      <TrustedCompanies />
    </div>
  );
}
