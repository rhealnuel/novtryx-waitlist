import React from "react";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const Footer: React.FC = () => {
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
      // add more — grid will wrap
    ],
  };

  return (
    <footer className="bg-white border-t border-[#F0F2F5] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="md:col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Novtryx Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#2100A0] to-[#8A2BE2] bg-clip-text text-transparent">
                Novtryx
              </span>
            </div>

            <p className="text-[#333333]/80 mb-6 leading-relaxed max-w-[26rem]">
              Empowering the next generation of tech professionals with
              industry-leading courses and expert instruction.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 flex-wrap">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="p-2.5 rounded-lg bg-[#F0F2F5] text-[#333333] hover:bg-gradient-to-br hover:from-[#2100A0] hover:to-[#8A2BE2] hover:text-white transition-all duration-300 inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8A2BE2]"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Courses */}
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="font-semibold text-[#333333] mb-4">Courses</h3>

            {/* responsive grid for course links:
                - 1 column on xs
                - 2 columns on sm
                - 3 columns on md+
            */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-6">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    className="block text-[#333333]/80 hover:text-[#8A2BE2] transition-colors duration-200 text-sm py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Example placeholder for other sections (Company / Support)
              Keep commented out in your original if you don't need them,
              but structure is here if you want to re-enable later. */}
          {/* <div>
            <h3 className="font-semibold text-[#333333] mb-4">Company</h3>
            ...
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F0F2F5] mt-8">
          <div className="flex flex-col items-center gap-3 md:flex-row md:justify-center">
            <p className="text-sm text-[#333333]/60 text-center md:text-left">
              © {new Date().getFullYear()} Novtryx. All rights reserved.
            </p>

         
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
