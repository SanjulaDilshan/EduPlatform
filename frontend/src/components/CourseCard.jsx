import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Layers } from "lucide-react";

const CATEGORY_STYLES = {
  development: {
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
    bar: "from-indigo-500 to-blue-500",
  },
  design: {
    badge: "bg-rose-50 text-rose-700 border-rose-200/70",
    bar: "from-rose-500 to-amber-500",
  },
  data: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    bar: "from-emerald-500 to-teal-500",
  },
  business: {
    badge: "bg-amber-50 text-amber-700 border-amber-200/70",
    bar: "from-amber-500 to-orange-500",
  },
  default: {
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    bar: "from-indigo-500 to-violet-500",
  },
};

function getCategoryStyle(category = "") {
  const normalized = category.toLowerCase();
  if (normalized.includes("dev") || normalized.includes("web") || normalized.includes("code")) {
    return CATEGORY_STYLES.development;
  }
  if (normalized.includes("design") || normalized.includes("ui")) {
    return CATEGORY_STYLES.design;
  }
  if (normalized.includes("data") || normalized.includes("ai") || normalized.includes("math")) {
    return CATEGORY_STYLES.data;
  }
  if (normalized.includes("business") || normalized.includes("manage")) {
    return CATEGORY_STYLES.business;
  }
  return CATEGORY_STYLES.default;
}

function CourseCard({ course }) {
  const category = course.category || "General";
  const style = getCategoryStyle(category);

  return (
    <article className="group flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <div>
        <div className={`h-2 w-full bg-gradient-to-r ${style.bar}`} />
        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${style.badge}`}
            >
              <Layers className="w-3.5 h-3.5" />
              {category}
            </span>
            {course.level && (
              <span className="text-xs font-medium text-slate-500">{course.level}</span>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
            {course.title}
          </h3>

          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
            {course.description || "Structured lessons and guided exercises built for mastery."}
          </p>
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            {course.lessons || "Self-paced"}
          </span>
          {course.duration && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {course.duration}
            </span>
          )}
        </div>

        <Link
          to="/courses"
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Explore
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export default CourseCard;
