import { ClassCard } from "@/components/shared/ClassCard";
import {
  GraduationCap,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100">

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-24">
        <div className="absolute inset-0 gradient-hero opacity-10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5QzkyQUMiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-r from-blue-500 to-purple-600 rounded-2xl mb-8 shadow-lg">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-4 leading-tight">
              Sunday School
              <span className="block text-3xl md:text-4xl mt-2 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                Exam Registration
              </span>
            </h1>
          </div>

          <div className="text-center mt-10 mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Choose Your Class
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
              Select the appropriate class registration form based on your current academic level.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ClassCard
              href="/register/class-x"
              classNumber="X"
              title="Class X"
              description="Register for Class X annual examinations. Perfect for first-time exam candidates."
              buttonText="Register for Class X"
              colorScheme="blue"
              animationClass="animate-slide-in-left"
            />

            <ClassCard
              href="/register/class-xi"
              classNumber="XI"
              title="Class XI"
              description="Register for Class XI annual examinations. Requires your Class X registration details."
              buttonText="Register for Class XI"
              colorScheme="green"
              animationClass="animate-fade-in-up"
            />

            <ClassCard
              href="/register/class-xii"
              classNumber="XII"
              title="Class XII"
              description="Register for Class XII annual examinations. Requires both Class X and XI registration details."
              buttonText="Register for Class XII"
              colorScheme="purple"
              animationClass="animate-slide-in-right"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
