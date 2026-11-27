import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  PlayCircle,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import api from "../services/api";
import CourseCard from "../components/CourseCard";

const CURRENT_YEAR = new Date().getFullYear();

const SAMPLE_COURSES = [
  {
    id: "sample-1",
    title: "Full-Stack Web Development Foundations",
    description:
      "Build responsive interfaces with React and design clean REST APIs with Node.js, Express, and SQL databases.",
    category: "Development",
    level: "Beginner",
    duration: "8 weeks",
  },
  {
    id: "sample-2",
    title: "Applied Data Analysis & Visualization",
    description:
      "Turn raw datasets into clear decisions through exploratory analysis, statistical reasoning, and visual storytelling.",
    category: "Data Science",
    level: "Intermediate",
    duration: "6 weeks",
  },
  {
    id: "sample-3",
    title: "Product & UI Design Systems",
    description:
      "Master typography, visual hierarchy, accessible color contrast, and reusable component libraries for modern web apps.",
    category: "Design",
    level: "All Levels",
    duration: "5 weeks",
  },
  {
    id: "sample-4",
    title: "Algorithms & Problem Solving",
    description:
      "Strengthen your core computer science intuition with step-by-step patterns for trees, graphs, and dynamic programming.",
    category: "Development",
    level: "Intermediate",
    duration: "10 weeks",
  },
  {
    id: "sample-5",
    title: "Digital Product Strategy",
    description:
      "Learn how teams validate ideas, prioritize roadmaps, and measure learning and engagement outcomes effectively.",
    category: "Business",
    level: "Beginner",
    duration: "4 weeks",
  },
  {
    id: "sample-6",
    title: "Introduction to Machine Learning",
    description:
      "Understand supervised and unsupervised learning workflows, model evaluation, and real-world deployment fundamentals.",
    category: "Data Science",
    level: "Intermediate",
    duration: "9 weeks",
  },
];

const PLATFORM_PILLARS = [
  {
    icon: BookOpen,
    title: "Structured Courses",
    description: "Clear modules designed to take you from fundamentals to real projects.",
  },
  {
    icon: Users,
    title: "Mentor-Led Learning",
    description: "Courses authored and curated directly by dedicated educators.",
  },
  {
    icon: PlayCircle,
    title: "Learn at Your Pace",
    description: "Revisit lessons anytime and build momentum on your own schedule.",
  },
  {
    icon: Award,
    title: "Student & Teacher Portals",
    description: "Dedicated spaces for learners to study and instructors to publish.",
  },
];

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    let isMounted = true;

    const loadCourses = async () => {
      try {
        const response = await api.get("/courses");
        if (!isMounted) return;

        if (Array.isArray(response.data) && response.data.length > 0) {
          setCourses(response.data);
          setIsFallback(false);
        } else {
          setCourses(SAMPLE_COURSES);
          setIsFallback(true);
        }
      } catch {
        if (!isMounted) return;
        setCourses(SAMPLE_COURSES);
        setIsFallback(true);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(
      courses.map((course) => course.category?.trim()).filter(Boolean)
    );
    return ["All", ...Array.from(unique)];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" ||
        (course.category || "").toLowerCase() === selectedCategory.toLowerCase();

      const matchesQuery =
        !query ||
        (course.title || "").toLowerCase().includes(query) ||
        (course.description || "").toLowerCase().includes(query) ||
        (course.category || "").toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [courses, searchQuery, selectedCategory]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const target = document.getElementById("featured-courses");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 border-b border-slate-200/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-indigo-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-sky-200/30 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Interactive Learning & Course Publishing</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Learn practical skills,{" "}
                <span className="text-indigo-600">guided by educators.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                EduPlatform brings students and teachers together in one focused
                workspace. Discover curated courses across engineering, data, design,
                and business—all structured for clarity and steady progress.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-1"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search courses by title, topic, or category..."
                    aria-label="Search courses"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  Find Courses
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  Browse Full Catalog
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-sm font-semibold transition-colors"
                >
                  Sign In to Your Account
                </Link>
              </div>
            </div>

            {/* Hero Showcase Panel */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Platform Overview
                    </p>
                    <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                      Ready to start learning?
                    </h2>
                  </div>
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600">
                    <Compass className="w-6 h-6" />
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
                    <p className="text-2xl font-bold text-slate-900">
                      {loading ? "—" : courses.length}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {isFallback ? "Preview Courses" : "Available Courses"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
                    <p className="text-2xl font-bold text-slate-900">
                      {Math.max(categories.length - 1, 1)}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      Subject Tracks
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Popular Tracks
                  </p>
                  <div className="space-y-2.5">
                    {courses.slice(0, 3).map((course) => (
                      <Link
                        key={course.id}
                        to="/courses"
                        className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {course.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {course.category || "General"}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{pillar.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-snug">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses & Tracks */}
      <section id="featured-courses" className="py-16 lg:py-20 bg-slate-50">
        <div id="tracks" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                <Layers className="w-4 h-4" />
                Course Catalog
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Featured Courses
              </h2>
              <p className="text-slate-600 mt-2 max-w-2xl">
                Filter by track or search by keyword to find your next area of focus.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
            >
              View all courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {isFallback && !loading && (
            <div className="mb-8 rounded-xl bg-indigo-50/70 border border-indigo-200/80 px-4 py-3 text-sm text-indigo-900 flex flex-wrap items-center justify-between gap-2">
              <span>
                Showing curated preview courses. Publish or seed courses in the backend to
                display your live catalog here.
              </span>
              <Link to="/courses" className="font-semibold underline hover:text-indigo-700">
                Open catalog page
              </Link>
            </div>
          )}

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-64 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="h-5 w-24 bg-slate-200 rounded-full" />
                    <div className="h-6 w-3/4 bg-slate-200 rounded" />
                    <div className="h-4 w-full bg-slate-100 rounded" />
                    <div className="h-4 w-5/6 bg-slate-100 rounded" />
                  </div>
                  <div className="h-4 w-1/3 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.slice(0, 6).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="text-lg font-semibold text-slate-900">
                No courses match your search
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try clearing your search filter or picking another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Role-based Experience */}
      <section id="for-roles" className="py-16 lg:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Built for both Students and Educators
            </h2>
            <p className="text-slate-600 mt-3">
              Whether you are picking up a new discipline or sharing your expertise,
              EduPlatform keeps everything organized.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                  For Students
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-4">
                  Learn with clarity and focus
                </h3>
                <p className="text-slate-600 mt-2 leading-relaxed">
                  Explore courses organized by category, follow structured descriptions,
                  and build lasting foundations without distraction.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    Browse courses across multiple disciplines
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    Clean, distraction-free study experience
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    Quick sign-in with your student account
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 font-semibold text-sm text-indigo-600 hover:text-indigo-700"
                >
                  Start exploring courses
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                  For Teachers
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-4">
                  Publish and manage your courses
                </h3>
                <p className="text-slate-600 mt-2 leading-relaxed">
                  Create well-structured courses with clear titles, descriptions, and
                  categories so students can find and learn from your material easily.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Streamlined course creation workflow
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Categorize topics for effortless discovery
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Role-based instructor access control
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 font-semibold text-sm text-emerald-700 hover:text-emerald-800"
                >
                  Sign in as an educator
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Take the next step in your learning journey.
            </h2>
            <p className="text-slate-300 mt-2">
              Jump straight into the course catalog or sign in to continue where you left off.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/courses"
              className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition-colors"
            >
              Explore Courses
            </Link>
            <Link
              to="/login"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-slate-200 font-semibold">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            <span>EduPlatform</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/courses" className="hover:text-white transition-colors">
              Courses
            </Link>
            <Link to="/login" className="hover:text-white transition-colors">
              Login
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {CURRENT_YEAR} EduPlatform. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
