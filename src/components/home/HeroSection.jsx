import { ArrowRight } from "lucide-react";
import { Button } from "../ui";

export const HeroSection = ({ data }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slideUp">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {data.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {data.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="group">
                {data.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fadeIn">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-200 to-secondary-200 rounded-2xl blur-3xl opacity-40" />
            <img
              src={data.image}
              alt="Hero"
              className="relative rounded-2xl shadow-2xl object-cover w-full h-96 lg:h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
