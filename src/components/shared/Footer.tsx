import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <GraduationCap className="w-6 h-6 md:w-8 md:h-8 text-blue-400 mr-3" />
              <span className="text-xl md:text-2xl font-bold">Sunday School Exams</span>
            </div>
            <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
              Empowering students through seamless examination registration.
              Modern, secure, and efficient - built for the future of
              education.
            </p>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/register/class-x"
                  className="hover:text-white transition-colors text-sm md:text-base"
                >
                  Class X Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/register/class-xi"
                  className="hover:text-white transition-colors text-sm md:text-base"
                >
                  Class XI Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/register/class-xii"
                  className="hover:text-white transition-colors text-sm md:text-base"
                >
                  Class XII Registration
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 md:pt-8 text-center">
          <p className="text-gray-500 font-light text-sm md:text-base">
            © {new Date().getFullYear()} Sunday School Examination Portal. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}