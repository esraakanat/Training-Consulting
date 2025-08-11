/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import { MdEmail } from "react-icons/md";
import { FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { ImWhatsapp } from "react-icons/im";
import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations("Footer");

  return (
    <footer className="border-y border-slate-300 p-12 bg-gray-50">
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row lg:justify-between items-center lg:items-start gap-8">
        <div className="flex items-center gap-12 flex-col lg:flex-row">
          <img className="w-32 h-32 object-contain" src="/Vista Consulting Logo Design.png" alt="VISTA CONSULTING Logo" />
          <p className="max-w-lg text-lg text-center lg:text-start leading-relaxed">
            {t(
              "VISTA CONSULTING is a coaching and consulting firm based in Saudi Arabia, dedicated to empowering organizations and individuals through expert guidance and support Our team of certified coaches, recognized by the International Coaching Federation (ICF), offers a comprehensive suite of services tailored to meet diverse needs of businesses and governmental agencies"
            )}
          </p>
        </div>
        <div className="flex flex-col gap-6 pt-4 justify-center items-center lg:justify-start lg:items-start">
          <div className="flex gap-3 items-center">
            <MdEmail className="w-6 h-6 text-[#1f8598]" />
            <h1 className="text-gray-700 font-medium">kntesraa82@gmail.com</h1>
          </div>
          <div className="flex gap-3 items-center">
            <FaPhoneAlt className="w-6 h-6 text-[#1f8598]" />
            <h1 className="text-gray-700 font-medium">+963968579126</h1>
          </div>
          <div className="flex gap-3 lg:items-center">
            <FaLocationDot className="w-6 h-6 text-[#1f8598]" />
            <h1 className="text-center text-gray-700 font-medium">
              {(" syria , damascus ")}
            </h1>
          </div>
          <div className="flex gap-4 justify-center items-center pt-2">
            
             
              <a
                href="https://www.whatsapp.com/+963968579126"
                target="_blank"
              >
                 <ImWhatsapp className="w-6 h-6" />
              </a>
            
              
              <a
                href="https://www.linkedin.com/in/esraa-knt/"
                target="_blank"
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
