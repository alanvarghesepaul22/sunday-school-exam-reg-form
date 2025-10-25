import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ClassCardProps {
  href: string;
  classNumber: string;
  title: string;
  description: string;
  buttonText: string;
  colorScheme: "blue" | "green" | "purple";
  animationClass: string;
}

export function ClassCard({
  href,
  classNumber,
  title,
  description,
  buttonText,
  colorScheme,
  animationClass,
}: ClassCardProps) {
  const colorClasses = {
    blue: {
      gradient: "from-blue-500 to-blue-600",
      hoverShadow: "group-hover:shadow-blue-200/50",
      hoverText: "group-hover:text-blue-600",
      buttonGradient:
        "from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
    },
    green: {
      gradient: "from-green-500 to-green-600",
      hoverShadow: "group-hover:shadow-green-200/50",
      hoverText: "group-hover:text-green-600",
      buttonGradient:
        "from-green-600 to-green-700 hover:from-green-700 hover:to-green-800",
    },
    purple: {
      gradient: "from-purple-500 to-purple-600",
      hoverShadow: "group-hover:shadow-purple-200/50",
      hoverText: "group-hover:text-purple-600",
      buttonGradient:
        "from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800",
    },
  };

  const colors = colorClasses[colorScheme];

  return (
    <Link href={href} className={`group ${animationClass}`}>
      <Card
        className={`h-full transition-all duration-500 hover:shadow-2xl hover:scale-105 bg-white/80 backdrop-blur-sm border-0 shadow-xl ${colors.hoverShadow} overflow-hidden relative`}
      >
        <CardHeader className="text-center pb-6 relative z-10">
          <div
            className={`inline-flex items-center justify-center w-16 h-16 bg-linear-to-r ${colors.gradient} rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
          >
            <span className="text-3xl font-bold text-white">{classNumber}</span>
          </div>
          <CardTitle
            className={`text-2xl text-gray-900 ${colors.hoverText} transition-colors font-bold`}
          >
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col justify-between text-center relative z-10 min-h-[140px]">
          <CardDescription className="text-gray-600 mb-6 text-base leading-relaxed font-light grow">
            {description}
          </CardDescription>
          <Button
            className={`w-full bg-linear-to-r ${colors.buttonGradient} text-white py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
          >
            {buttonText}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
