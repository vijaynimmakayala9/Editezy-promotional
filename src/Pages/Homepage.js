import React from "react";
import Navbar from "./Navbar";
import KeyFeatures from "./KeyFeatures";
import WhyUs from "./WhyUs";
import SchoolERP from "./Erp";
import AdmissionManagement from "./AdmissionManagement";
import LearningManagement from "./LearningManagement";
import ExaminationSoftware from "./ExaminationSoftware";
import WebsiteMobileApp from "./Website&Mobile";
import AboutUs from "./AboutUs";
import OurMission from "./OurMission";
import Vision from "./Vision";
import ContactUs from "./ContactUs";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image12 from "../images/image12.png";
import image2 from "../images/image2.png";
import image6 from "../images/image6.png";
import image8 from "../images/image8.png";
import image9 from "../images/image9.png";
import image10 from "../images/image10.png";
import DownloadApp from "./DownloadApp";

const HomePage = () => {
  const navigate = useNavigate();
  const images = [image12, image2, image6, image8, image9, image10];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div>
      {/* Static Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="bg-white flex flex-col lg:flex-row justify-between items-center px-6 py-12 mt-24"
      >
        {/* Left Side Text */}
        <div className="text-gray-800 w-full max-w-lg mb-6 lg:mb-0">
          <h1 className="text-3xl font-bold mb-4 ml-4">
            Welcome to <span className="text-purple-700">EDIT EZY</span>
          </h1>
          <p className="text-lg mb-3 ml-4">
            The easiest way to create, edit, and download your own <span className="font-bold">Posters</span> & <span className="font-bold">Business Cards</span>.
          </p>
          <p className="text-lg mb-3 ml-4">
            With <span className="font-bold text-purple-700">EDIT EZY</span>, you can now design stunning posters and business cards for any occasion, including birthday, anniversary events, promotional activities, or business purposes.
          </p>
          <p className="text-lg ml-4">
            Our easy-to-use editor allows you to customize templates, add your own text, images, and logos, and instantly download high-quality designs ready for printing.
          </p>

          {/* Download Button */}
          <a
            href="https://apkpure.com/group/in.poster.editezy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 ml-4 px-6 py-3 text-white font-semibold rounded-full shadow-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-colors duration-300"
          >
            Download Our APP
          </a>
        </div>

        {/* Right Side Image */}
        <div className="w-full max-w-xl">
          <img
            src="https://img.freepik.com/premium-vector/full-stack-developer-job-2d-illustration-concept_151150-27976.jpg"
            alt="EDIT EZY Feature"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </section>

      {/* Other Sections */}
      <div className="">
        <hr className="border-t-2 border-gray-300" />

        {/* All Sections */}
        <section id="features"><KeyFeatures /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="whyus"><WhyUs /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="schoolerp"><SchoolERP /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="aboutus"><AboutUs /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="ourmission"><OurMission /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="vision"><Vision /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="download"><DownloadApp /></section>
        <hr className="border-t-2 border-gray-300" />
        <section id="contactus"><ContactUs /></section>
        <hr className="border-t-2 border-gray-300" />
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
