import { StatsCounter } from "@/components/ui/stats-counter";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import logoUrl from "@assets/Untitle-3_1757321485051.png";
import heroBackgroundUrl from "@assets/technological-futuristic-holograms-logistics-means-transport_1757354177026.jpg";
import timelineImageUrl from "@assets/411786072_71ecba93-e6e2-4ec1-8fa6-8d22c760fdff_1757357774592.jpg";
import globalMatchmakingImageUrl from "@assets/3226134_43079_1757358766839.jpg";
import endToEndManagementImageUrl from "@assets/12552766_4991713_1757358766840.jpg";
import aiDocumentationImageUrl from "@assets/25225793_7040143_1757358766841.jpg";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full nav-backdrop z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center gap-3">
              <img 
                src={logoUrl}
                alt="KaroTradz Logo" 
                className="w-8 h-8 object-contain"
                data-testid="logo-image"
              />
              <h1 className="text-2xl font-bold text-primary" data-testid="logo">KaroTradz</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('story')}
                  className="text-muted-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-story"
                >
                  Our Story
                </button>
                <button 
                  onClick={() => scrollToSection('product')}
                  className="text-muted-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-product"
                >
                  Product
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-muted-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-contact"
                >
                  Contact
                </button>
              </div>
            </div>
            <Button 
              onClick={() => scrollToSection('waitlist-cta')}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="nav-waitlist-button"
            >
              Join Waitlist
            </Button>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section id="home" className="hero-section pt-16 min-h-screen flex items-center relative overflow-hidden">
        {/* Background Image with Low Opacity */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBackgroundUrl}
            alt="Futuristic global trade logistics"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-background/80"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
          {/* Main Headline */}
          <div className="space-y-8">
            <h1 className="md:text-7xl font-bold pl-[0px] pr-[0px] ml-[11px] mr-[11px] text-[71px] text-[#f5f5f5]" data-testid="hero-headline">
              <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
                Digitizing Global Trade<br />for MSMEs
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-[#bababa]" data-testid="hero-tagline">
              Where AI Powers The Global Trade.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <Button 
                onClick={() => scrollToSection('waitlist-cta')}
                className="bg-primary text-primary-foreground px-8 py-4 text-lg font-medium hover:bg-primary/90 transition-colors"
                data-testid="button-join-waitlist"
              >
                Join Waitlist
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection('story')}
                className="border-border text-foreground px-8 py-4 text-lg font-medium hover:bg-accent transition-colors"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
        
        {/* Curved Glow Effect */}
        <div className="curved-glow"></div>
      </section>
      {/* Quick Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="stats-title">
              The Global Trade Challenge
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="stats-description">
              Despite massive potential, most MSMEs remain locked out of global markets due to complex processes and barriers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="tech-card rounded-xl p-8 shadow-lg text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-4">
                <StatsCounter end={15} suffix="M+" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid="stat-1-title">
                Indian MSMEs
              </h3>
              <p className="text-muted-foreground" data-testid="stat-1-description">
                But less than 1% trade globally due to barriers and complexity
              </p>
            </Card>
            
            <Card className="tech-card rounded-xl p-8 shadow-lg text-center">
              <div className="text-4xl md:text-5xl font-bold text-destructive mb-4">
                <StatsCounter end={40} suffix="%" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid="stat-2-title">
                Trade Deals Fail
              </h3>
              <p className="text-muted-foreground" data-testid="stat-2-description">
                Due to paperwork, compliance, and logistics challenges
              </p>
            </Card>
            
            <Card className="tech-card rounded-xl p-8 shadow-lg text-center">
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-4">
                <StatsCounter end={500} suffix="B+" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid="stat-3-title">
                Trade Potential
              </h3>
              <p className="text-muted-foreground" data-testid="stat-3-description">
                Our mission: Unlock this massive opportunity for MSMEs
              </p>
            </Card>
          </div>
        </div>
      </section>
      {/* Our Story Section */}
      <section id="story" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#fa681e]" data-testid="story-title">Our Journey</h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p data-testid="story-paragraph-1">
                    KaroTradz was born out of real experience in the world of global trade. Our founder, 
                    <strong className="text-foreground"> Kishan Vaghani</strong>, worked as an export broker and saw firsthand how MSME 
                    manufacturers struggled with documentation, compliance, and reaching buyers.
                  </p>
                  <p data-testid="story-paragraph-2">
                    Most businesses lost opportunities not because of product quality, but because the trade process was too complex.
                  </p>
                  <p data-testid="story-paragraph-3">
                    Together with co-founder <strong className="text-foreground">Sachin Singh</strong>, an experienced technologist, 
                    the idea of KaroTradz came alive in 2025 — to build a digital-first platform that makes global trade simple, 
                    transparent, and accessible for every manufacturer and importer.
                  </p>
                </div>
              </div>
              
              {/* Mission & Vision */}
              <div className="space-y-6">
                <Card className="tech-card rounded-xl p-6 border-primary/20">
                  <h3 className="text-xl font-semibold text-primary mb-3" data-testid="mission-title">Our Mission</h3>
                  <p className="text-muted-foreground" data-testid="mission-text">
                    To simplify international trade for MSMEs by providing an end-to-end platform that eliminates barriers, reduces complexity, and creates sustainable growth opportunities.
                  </p>
                </Card>
                
                <Card className="tech-card rounded-xl p-6 border-secondary/20">
                  <h3 className="text-xl font-semibold text-secondary mb-3" data-testid="vision-title">Our Vision</h3>
                  <p className="text-muted-foreground" data-testid="vision-text">
                    To be the leading global platform empowering Indian MSMEs to seamlessly access international markets, driving economic growth and creating millions of jobs.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Preview Section */}
      <section id="product" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="features-title">
              Transforming Trade Through Technology
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="features-description">
              Our AI-powered platform eliminates the complexity that keeps MSMEs out of global markets.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="tech-card rounded-xl p-8 shadow-lg" data-testid="feature-1">
              <img 
                src={aiDocumentationImageUrl}
                alt="AI-powered API integration and automated documentation system" 
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-semibold text-card-foreground mb-4">AI-Powered Documentation</h3>
              <p className="text-muted-foreground">Automate complex trade documentation and ensure compliance with AI assistance.</p>
            </Card>
            
            <Card className="tech-card rounded-xl p-8 shadow-lg" data-testid="feature-2">
              <img 
                src={globalMatchmakingImageUrl}
                alt="Global network connections linking international business partners" 
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Global Matchmaking</h3>
              <p className="text-muted-foreground">Connect with verified buyers and suppliers worldwide through our intelligent matching system.</p>
            </Card>
            
            <Card className="tech-card rounded-xl p-8 shadow-lg" data-testid="feature-3">
              <img 
                src={endToEndManagementImageUrl}
                alt="Business dashboard and analytics for comprehensive trade management" 
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-semibold text-card-foreground mb-4">End-to-End Management</h3>
              <p className="text-muted-foreground">Manage your entire trade journey from discovery to delivery in one platform.</p>
            </Card>
          </div>
        </div>
      </section>
      {/* Call to Action Section */}
      <section id="waitlist-cta" className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="hero-gradient rounded-2xl p-12 text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="cta-title">
              Ready to Join the Global Trade Revolution?
            </h2>
            <p className="text-xl mb-8 opacity-90" data-testid="cta-description">
              Be among the first to experience simplified global trade. Join our waitlist and get early access to KaroTradz.
            </p>
            
            <WaitlistForm 
              variant="cta" 
              placeholder="Enter your business email"
              data-testid="cta-waitlist-form"
            />
            
            <p className="text-sm opacity-75 mt-4" data-testid="cta-disclaimer">
              No spam, just updates on our launch and exclusive early access.
            </p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer id="contact" className="bg-foreground text-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-background mb-4" data-testid="footer-logo">KaroTradz</h3>
              <p className="text-muted mb-6 max-w-md" data-testid="footer-description">
                Digitizing global trade for MSMEs with AI-powered tools, digital documentation, and end-to-end management.
              </p>
              <div className="text-sm text-muted">
                <p data-testid="footer-founders">Founded by Kishan Vaghani & Sachin Singh</p>
                <p className="mt-2" data-testid="footer-copyright">© 2025 KaroTradz. All rights reserved.</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-background mb-4" data-testid="footer-company-title">Company</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li>
                  <button 
                    onClick={() => scrollToSection('story')}
                    className="hover:text-background transition-colors"
                    data-testid="footer-link-story"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('product')}
                    className="hover:text-background transition-colors"
                    data-testid="footer-link-product"
                  >
                    Product
                  </button>
                </li>
                <li><a href="#" className="hover:text-background transition-colors" data-testid="footer-link-careers">Careers</a></li>
                <li><a href="#" className="hover:text-background transition-colors" data-testid="footer-link-blog">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-background mb-4" data-testid="footer-connect-title">Connect</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li><a href="mailto:hello@karotradz.com" className="hover:text-background transition-colors" data-testid="footer-link-contact">Contact Us</a></li>
                <li><a href="#" className="hover:text-background transition-colors" data-testid="footer-link-support">Support</a></li>
                <li><a href="#" className="hover:text-background transition-colors" data-testid="footer-link-linkedin">LinkedIn</a></li>
                <li><a href="#" className="hover:text-background transition-colors" data-testid="footer-link-twitter">Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
