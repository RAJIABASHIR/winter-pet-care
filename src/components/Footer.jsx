import React from "react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="mt-12">
      <div className="bg-black text-white py-12">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
            <div className="md:col-span-2">
              <div className="font-bold text-lg">winter-pet-care</div>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                winter-pet-care builds delightful, productive apps for pet parents. We focus
              on simple experiences that help millions keep their furry friends cozy,
              safe, and healthy every day in winter.
              </p>
            </div>
            <div>
              <div className="font-semibold mb-3">Company</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Our Mission</a></li>
                <li><a href="#" className="hover:text-white">Contact Sales</a></li>
              </ul>
            </div>

            <div>
              <div className="font-semibold mb-3">Services</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Products &amp; Services</a></li>
                <li><a href="#" className="hover:text-white">Customer Stories</a></li>
                <li><a href="/apps" className="hover:text-white">Download Apps</a></li>
              </ul>
            </div>

            <div>
              <div className="font-semibold mb-3">Information</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms &amp; Conditions</a></li>
                <li><a href="#" className="hover:text-white">Join Us</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-3">Social Links</div>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                  <BsTwitterX />@pet-care
                </li>
                <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                  <FaLinkedinIn /> /company/pet-care
                </li>
                <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                  <FaFacebookF /> @pet-care
                </li>
                <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                  <MdEmail /> support@pet-care
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 my-8" />
          <div className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} WINTER-PET-CARE — All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}