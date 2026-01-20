
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Brain, 
  Clock, 
  CheckCircle2, 
  Users, 
  Star, 
  ArrowRight, 
  Menu, 
  X,
  Sparkles,
  Zap,
  Target
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-effect shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <Brain className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Lumina<span className="text-indigo-600">AI</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How it works</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Subjects</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
            <div className="flex items-center gap-3 ml-4">
              <button className="px-5 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
                Log in
              </button>
              <button className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all active:scale-95">
                Sign up free
              </button>
            </div>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top duration-300">
          <a href="#" className="text-lg font-medium text-slate-700">How it works</a>
          <a href="#" className="text-lg font-medium text-slate-700">Subjects</a>
          <a href="#" className="text-lg font-medium text-slate-700">Pricing</a>
          <hr className="border-slate-100" />
          <button className="w-full py-3 text-center font-semibold text-slate-700 border border-slate-200 rounded-xl">Log in</button>
          <button className="w-full py-3 text-center font-semibold text-white bg-indigo-600 rounded-xl">Sign up free</button>
        </div>
      )}
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors duration-300">
      <Icon className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors duration-300" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-full border border-indigo-100">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Next-Gen Personalized Learning</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Unlock your potential with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Lumina AI</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                The world's most advanced AI tutor designed to adapt to your unique learning style. Master any subject with real-time feedback and 24/7 support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 transition-all flex items-center justify-center gap-2">
                  Start Learning Now <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  View Demo
                </button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img 
                      key={i}
                      className="w-12 h-12 rounded-full border-4 border-white shadow-sm object-cover" 
                      src={`https://picsum.photos/seed/${i + 10}/100/100`} 
                      alt="Student"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm font-medium text-slate-500">Trusted by 50,000+ students globally</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-500/10 rounded-[3rem] blur-3xl -z-10 animate-pulse"></div>
              <div className="relative bg-white p-4 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-slate-100">
                <img 
                  src="https://picsum.photos/seed/learn/800/600" 
                  alt="AI Tutor Interface" 
                  className="rounded-[2rem] w-full object-cover aspect-video sm:aspect-square md:aspect-video lg:aspect-square xl:aspect-video"
                />
                
                {/* Floating UI Elements */}
                <div className="absolute -top-8 -right-8 bg-white p-4 rounded-2xl shadow-lg border border-slate-50 hidden sm:block animate-bounce" style={{ animationDuration: '4s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">Mastery Level</p>
                      <p className="text-lg font-bold text-slate-900">Calculus: 94%</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-50 hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Zap className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">Session Streak</p>
                      <p className="text-lg font-bold text-slate-900">12 Days 🔥</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-12 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-400 font-semibold mb-8 uppercase tracking-widest text-xs">Partnered with leading institutions</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale invert items-center">
            <span className="text-2xl font-bold">Stanford</span>
            <span className="text-2xl font-bold">MIT</span>
            <span className="text-2xl font-bold">Oxford</span>
            <span className="text-2xl font-bold">Berkeley</span>
            <span className="text-2xl font-bold">Cambridge</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-indigo-600 font-bold text-sm tracking-widest uppercase">Why Choose Lumina</h2>
            <p className="text-4xl md:text-5xl font-extrabold text-slate-900">The smart way to learn everything, faster.</p>
            <p className="text-lg text-slate-500">We've combined cognitive science with state-of-the-art AI to create a learning experience that feels like magic.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Target}
              title="Adaptive Pathways"
              description="Our AI identifies your knowledge gaps in real-time and builds a custom curriculum that focuses exactly on what you need to learn next."
            />
            <FeatureCard 
              icon={Clock}
              title="24/7 Instant Tutor"
              description="Never get stuck again. Our AI is available at any hour to explain complex concepts, solve problems, or give you a hint when you need it."
            />
            <FeatureCard 
              icon={Users}
              title="Interactive Dialogue"
              description="Don't just watch videos. Engage in a conversational learning experience that asks you questions and ensures you truly understand the material."
            />
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonial Section */}
      <section className="py-24 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/stud1/400/500" className="rounded-3xl shadow-lg mt-8" alt="Student studying" />
              <img src="https://picsum.photos/seed/stud2/400/500" className="rounded-3xl shadow-lg -mt-8" alt="Student studying" />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">"Lumina AI changed how I prepare for my finals. It's like having a private professor who never gets tired."</h2>
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/sarah/100/100" className="w-16 h-16 rounded-full border-4 border-white shadow-md" alt="Sarah Chen" />
                <div>
                  <p className="font-bold text-lg text-slate-900">Sarah Chen</p>
                  <p className="text-slate-500">Medical Student, Johns Hopkins University</p>
                </div>
              </div>
              <div className="flex gap-12 pt-8">
                <div>
                  <p className="text-4xl font-extrabold text-indigo-600">85%</p>
                  <p className="text-slate-600 font-medium">Faster Retention</p>
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-indigo-600">4.9/5</p>
                  <p className="text-slate-600 font-medium">User Rating</p>
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-indigo-600">1M+</p>
                  <p className="text-slate-600 font-medium">Flashcards Mastered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-300">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-indigo-500 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-violet-500 rounded-full opacity-50 blur-3xl"></div>
            
            <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">Ready to master any subject?</h2>
              <p className="text-xl text-indigo-100">Join thousands of students who are already using Lumina to achieve their dreams. Sign up in 30 seconds.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-xl shadow-lg hover:scale-105 transition-all">
                  Get Started for Free
                </button>
                <button className="px-10 py-5 bg-indigo-700 text-white border border-indigo-400/30 rounded-2xl font-bold text-xl hover:bg-indigo-800 transition-all">
                  View Pricing
                </button>
              </div>
              <p className="text-indigo-200 text-sm">No credit card required. Free basic plan forever.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <Brain className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-slate-900">LuminaAI</span>
              </div>
              <p className="text-slate-500 leading-relaxed">Making world-class tutoring accessible to everyone, anywhere, anytime.</p>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'YouTube'].map(social => (
                  <div key={social} className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-all">
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-slate-400 rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Product</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Study Tools</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Mobile App</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Chrome Extension</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Subjects</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Mathematics</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Computer Science</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Physics & Bio</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Language Arts</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <hr className="border-slate-200 mb-10" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-medium">
            <p>© 2024 Lumina Learning Inc. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
