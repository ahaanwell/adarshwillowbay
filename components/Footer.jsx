import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <div className="bg-white p-4 flex flex-col gap-4 relative border border-gray-200">

        <div className="lg:px-6">
          <p className="text-xs text-gray-700 leading-relaxed">
            <span className="font-medium">Disclaimer</span>: This website is an independent
            informational portal for Adarsh Willow Bay, managed by a RERA-authorized real estate
            agent and not by the official developer. Project facts, apartment configurations,
            sizes, amenities, prices, possession timelines and availability are indicative and may
            be revised without notice. Images, maps and visual presentations are for reference only
            and should not be treated as final representations of the development. Visitors should
            verify the developer&apos;s identity, RERA registration, approvals, title records,
            cost sheet and Agreement for Sale through official sources before booking or making a
            payment. Enquiry details may be shared with RERA-registered developers or authorized
            sales partners for response and follow-up, and may be used to send relevant project
            updates by phone, SMS, email or WhatsApp. Website content is provided for general
            information and does not create an offer, guarantee or contractual commitment.
          </p>
        </div>

        {/* Divider */}
          <div className="border-t border-gray-200"></div>
          <div className="flex justify-center gap-4 text-xs md:text-sm">
            <Link
              href="/privacy-policy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            <span className="mx-2 text-gray-300">|</span>
            <Link
              href="/disclaimer"
              className="font-medium text-primary hover:underline"
            >
              Disclaimer
            </Link>
            <span className="mx-2 text-gray-300">|</span>
            <Link
              href="/contact"
              className="font-medium text-primary hover:underline"
            >
              Contact
            </Link>
          </div>
          {/* Social Media */}
          <div className="flex justify-center gap-5">
            <a
              href="https://www.facebook.com/adarshwillowbay"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm"
            >
              <FaFacebookF size={14} />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gradient-to-r hover:from-pink-500 hover:to-yellow-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm"
            >
              <FaInstagram size={14} />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-blue-700 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm"
            >
              <FaLinkedinIn size={14} />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-sky-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm"
            >
              <FaTwitter size={14} />
            </a>
            <a
              href="https://www.youtube.com/@adarshwillowbay"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-sm"
            >
              <FaYoutube size={14} />
            </a>
          </div>

          <div className="border-t border-gray-200"></div>

          {/* Copyright */}
          <p className="text-center text-xs md:text-sm text-gray-600">
            © 2026 Adarsh Willow Bay. All rights reserved.
            <span className="hidden md:inline mx-2 text-gray-300">|</span>
            <span className="mx-2 text-gray-300">|</span>
            Developed and Marketing by{" "}
            <a
              href="https://www.mndigitalagency.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              M2N Digital Agency
            </a>
          </p>
      </div>
    </footer>
  );
}