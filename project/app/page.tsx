import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DoshaSection from '@/components/DoshaSection';
import ConstitutionSection from '@/components/ConstitutionSection';
import Footer from '@/components/Footer';
import AyurvedicKnowledge from '@/components/AyurvedicKnowledge';
import ReviewsSection from '@/components/ReviewsSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="space-y-6 sm:space-y-8">
          <div className="full-width-section">
            <DoshaSection />
          </div>
          <div className="full-width-section">
            <ConstitutionSection />
          </div>
          <div className="card-flexible">
            <AyurvedicKnowledge />
          </div>
          <div className="card-flexible">
            <ReviewsSection />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}