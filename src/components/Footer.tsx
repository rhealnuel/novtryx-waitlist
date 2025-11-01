import React from "react";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, url: "#" },
    { name: "Twitter", icon: Twitter, url: "#" },
    { name: "LinkedIn", icon: Linkedin, url: "#" },
    { name: "Instagram", icon: Instagram, url: "#" },
    { name: "YouTube", icon: Youtube, url: "#" },
  ];

  const footerLinks = {
    courses: [
      { name: "Frontend Web Development", url: "#" },
      { name: "Backend Development", url: "#" },
      { name: "Data Analytics", url: "#" },
      { name: "UI/UX Design", url: "#" },
      { name: "Mobile Development", url: "#" },
    ],
    // company: [
    //   { name: "About Us", url: "#" },
    //   { name: "Our Team", url: "#" },
    //   { name: "Careers", url: "#" },
    //   { name: "Contact", url: "#" },
    // ],
    // support: [
    //   { name: "Help Center", url: "#" },
    //   { name: "Privacy Policy", url: "#" },
    //   { name: "Terms of Service", url: "#" },
    //   { name: "FAQs", url: "#" },
    //],
  };

  return (
    <footer className="bg-white border-t border-[#F0F2F5] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 ">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-end gap-3 mb-4">
              <img src="/logo.png" alt="Novtryx Logo" className="h-10 w-10 object-contain" />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#2100A0] to-[#8A2BE2] bg-clip-text text-transparent">
                Novtryx
              </span>
            </div>
            <p className="text-[#333333]/70 mb-6 leading-relaxed max-w-sm">
              Empowering the next generation of tech professionals with industry-leading courses and expert instruction.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-[#F0F2F5] text-[#333333] hover:bg-gradient-to-br hover:from-[#2100A0] hover:to-[#8A2BE2] hover:text-white transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4">Courses</h3>
            <ul className=" flex w-full flex-wrap gap-3">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    className="text-[#333333]/70 hover:text-[#8A2BE2] transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          {/* <div>
            <h3 className="font-semibold text-[#333333] mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    className="text-[#333333]/70 hover:text-[#8A2BE2] transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Support */}
          {/* <div>
            <h3 className="font-semibold text-[#333333] mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    className="text-[#333333]/70 hover:text-[#8A2BE2] transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F0F2F5]  flex   justify-center items-center gap-4">
          <p className="text-sm text-[#333333]/60 text-center">
            © {new Date().getFullYear()} Novtryx. All rights reserved.
          </p>
          {/* <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#333333]/60 hover:text-[#8A2BE2] transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-[#333333]/60 hover:text-[#8A2BE2] transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-[#333333]/60 hover:text-[#8A2BE2] transition-colors duration-200">
              Cookie Policy
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;