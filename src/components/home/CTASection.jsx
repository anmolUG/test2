import { ArrowRight } from "lucide-react";
import { Button } from "../ui";

export const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Ready to Transform Your Fitness?
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Start your fitness journey today with personalized workouts, tracking,
          and community support.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            variant="secondary"
            size="lg"
            className="group bg-white text-primary-600 hover:bg-gray-100"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
};
