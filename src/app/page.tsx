"use client"
import React, { useState } from "react";
import { CheckCircle2, Code, Server, BarChart3, Palette, Smartphone, ArrowRight, Mail, Check } from "lucide-react";
import Footer from "@/components/Footer";

const Page = () => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ email: "", name: "" });
  const [errorMessage, setErrorMessage] = useState("")

  const courses = [
    { 
      id: "frontend-web", 
      name: "Frontend Web Development", 
      icon: Code, 
      description: "Master React, Next.js, and modern frontend technologies",
      duration: "12 weeks"
    },
    { 
      id: "backend", 
      name: "Backend Development", 
      icon: Server, 
      description: "Build scalable APIs with Node.js, databases, and cloud services",
      duration: "14 weeks"
    },
    { 
      id: "data-analytics", 
      name: "Data Analytics", 
      icon: BarChart3, 
      description: "Analyze data with Python, SQL, and visualization tools",
      duration: "10 weeks"
    },
    { 
      id: "uiux", 
      name: "UI/UX Design", 
      icon: Palette, 
      description: "Design beautiful, user-centered digital experiences",
      duration: "8 weeks"
    },
    { 
      id: "mobile-dev", 
      name: "Mobile Development", 
      icon: Smartphone, 
      description: "Create native apps with React Native and Flutter",
      duration: "12 weeks"
    },
  ];

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async () => {
  setErrors({ email: "", name: "" });
    
  let hasError = false;
  if (!name.trim()) {
    setErrors(prev => ({ ...prev, name: "Name is required" }));
    hasError = true;
  }
  if (!validateEmail(email)) {
    setErrors(prev => ({ ...prev, email: "Please enter a valid email address" }));
    hasError = true;
  }
  if (!selectedCourse) {
    hasError = true;
  }
    
  if (hasError) return;

  setIsLoading(true);

  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, selectedCourse }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (res.status === 422 && data.errors) {
        // map validation errors to state
        setErrors(prev => ({ ...prev, ...data.errors }));
      } else if (res.status === 409) {
        // duplicate or business logic error
        // display to user however you prefer
        setErrorMessage(data.message || "Conflict");
      } else {
        setErrorMessage(data.message || "Something went wrong");
      }
      setIsLoading(false);
      return;
    }

    // success
    setSubmitted(true);
  } catch (err) {
    console.error(err);
    alert("Network error. Please try again.");
  } finally {
    setIsLoading(false);
  }
};


  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSubmit();
    }
  };



  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-[#F0F2F5]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-end gap-3">
            <img src="/logo.png" alt="Novtryx Logo" className="h-10 w-10 object-contain" />
            <span className="text-2xl font-bold bg-gradient-to-r from-[#2100A0] to-[#8A2BE2] bg-clip-text text-transparent leading-tight">
              Novtryx
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#2100A0] via-[#8A2BE2] to-[#2100A0] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#00BCD4]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#8A2BE2]/30 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-white/20">
            <div className="w-2 h-2 bg-[#4CAF50] rounded-full animate-pulse"></div>
            <span className="text-white text-sm font-medium">Launching Soon</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Transform Your Career with<br />Industry-Leading Tech Skills
          </h1>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Join thousands of professionals gaining in-demand skills through our comprehensive, 
            instructor-led courses designed for career advancement.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative -mt-12 pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-[#F0F2F5] to-white px-8 md:px-12 py-8 border-b border-[#F0F2F5]">
              <h2 className="text-2xl md:text-3xl font-bold text-[#333333] mb-2">
                Join the Waitlist
              </h2>
              <p className="text-[#333333]/70">
                Be among the first to access our courses and receive exclusive early-bird benefits.
              </p>
            </div>

            {/* Form Content */}
            <div className="px-8 md:px-12 py-10">
              {/* Personal Information */}
              <div className="mb-10">
                <h3 className="text-lg font-semibold text-[#333333] mb-6">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#333333] mb-2">
                      Full Name <span className="text-[#8A2BE2]">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="John Doe"
                      disabled={isLoading}
                      className={`w-full px-4 py-3 rounded-lg border-2 ${
                        errors.name ? 'border-red-400' : 'border-[#F0F2F5]'
                      } text-[#333333] placeholder-[#333333]/40 focus:outline-none focus:border-[#8A2BE2] focus:ring-4 focus:ring-[#8A2BE2]/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#333333] mb-2">
                      Email Address <span className="text-[#8A2BE2]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="john@example.com"
                      disabled={isLoading}
                      className={`w-full px-4 py-3 rounded-lg border-2 ${
                        errors.email ? 'border-red-400' : 'border-[#F0F2F5]'
                      } text-[#333333] placeholder-[#333333]/40 focus:outline-none focus:border-[#8A2BE2] focus:ring-4 focus:ring-[#8A2BE2]/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* Course Selection */}
              <div className="mb-10">
                <h3 className="text-lg font-semibold text-[#333333] mb-2">
                  Select Your Course <span className="text-[#8A2BE2]">*</span>
                </h3>
                <p className="text-sm text-[#333333]/60 mb-6">Choose the program that aligns with your career goals</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courses.map((course) => {
                    const Icon = course.icon;
                    const isSelected = selectedCourse === course.id;
                    return (
                      <button
                        key={course.id}
                        onClick={() => setSelectedCourse(course.id)}
                        className={`relative p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                          isSelected
                            ? "border-[#8A2BE2] bg-gradient-to-br from-[#8A2BE2]/5 to-[#2100A0]/5 shadow-lg"
                            : "border-[#F0F2F5] bg-white hover:border-[#00BCD4]/30 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`flex-shrink-0 p-3 rounded-xl transition-all duration-300 ${
                            isSelected 
                              ? "bg-gradient-to-br from-[#2100A0] to-[#8A2BE2] shadow-md" 
                              : "bg-[#F0F2F5]"
                          }`}>
                            <Icon className={`w-6 h-6 ${isSelected ? "text-white" : "text-[#2100A0]"}`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className={`font-semibold mb-2 ${isSelected ? "text-[#8A2BE2]" : "text-[#333333]"}`}>
                              {course.name}
                            </h4>
                            <p className="text-sm text-[#333333]/60 mb-3 leading-relaxed">
                              {course.description}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium text-[#00BCD4] bg-[#00BCD4]/10 px-2 py-1 rounded">
                                {course.duration}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {isSelected && (
                          <div className="absolute -top-2 -right-2">
                            <div className="p-1 bg-white rounded-full shadow-lg">
                              <CheckCircle2 className="w-6 h-6 text-[#4CAF50]" />
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
               {
                  errorMessage && 
                  <p className="text-red-500 italic text-center py-2">{errorMessage} </p>
                }
            {
              submitted && !errorMessage?.trim() && 
              <p className="text-green-500 italic text-center py-2">Congratulatons you have successfully joined the waitlist </p>
            }
              <button
                onClick={handleSubmit}
                disabled={!selectedCourse || !email || !name || isLoading}
                className={`w-full py-4 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 ${
                  selectedCourse && email && name && !isLoading
                    ? "bg-gradient-to-r from-[#2100A0] to-[#8A2BE2] hover:from-[#2100A0]/90 hover:to-[#8A2BE2]/90 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    : "bg-[#F0F2F5] text-[#333333]/40 cursor-not-allowed"
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Join Waitlist</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Footer Note */}
              <p className="text-center text-sm text-[#333333]/50 mt-6">
                By joining, you'll receive updates about course launches and exclusive offers.
              </p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#2100A0] mb-2">5,000+</div>
              <div className="text-sm text-[#333333]/70">Professionals Registered</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#8A2BE2] mb-2">5</div>
              <div className="text-sm text-[#333333]/70">Career-Focused Courses</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#00BCD4] mb-2">Expert</div>
              <div className="text-sm text-[#333333]/70">Industry Instructors</div>
            </div>
          </div>
        </div>
      </div>

      {/* footer */}
      <Footer/>
    </div>
  );
};

export default Page;