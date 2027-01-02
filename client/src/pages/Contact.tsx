
import NewsLetterBox from "../components/NewsLetterBox";
import Title from "../components/Title";

import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="border-t border-gray-200">

      {/* Page Heading */}
      <div className="text-center text-2xl pt-12">
        <Title text1={"CONTACT"} text2={"US"} />
        <p className="text-sm text-gray-500 mt-3">
          We'd love to hear from you. Get in touch with our team.
        </p>
      </div>

      {/* Contact Information */}
      <div className="my-16 flex flex-col md:flex-row gap-12 lg:gap-20 items-center">

        {/* Store Image */}
        <div className="w-full md:w-1/2">
          <img
            className="w-full h-[350px] md:h-[450px] object-cover rounded-sm"
            src={assets.contact_img}
            alt="Our eBay store office"
          />
        </div>

        {/* Contact Details */}
        <div className="w-full md:w-1/2 flex flex-col gap-8">

          {/* Store Address */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Our Office
            </h2>

            <p className="text-gray-500 leading-7">
              eBay India Customer Support
              <br />
              Mumbai, Maharashtra
              <br />
              India
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Get In Touch
            </h2>

            <div className="flex flex-col gap-3 text-gray-500">

              <p>
                <span className="font-medium text-gray-700">
                  Email:
                </span>{" "}
                support@example.com
              </p>

              <p>
                <span className="font-medium text-gray-700">
                  Phone:
                </span>{" "}
                +91 98765 43210
              </p>

              <p>
                <span className="font-medium text-gray-700">
                  Support:
                </span>{" "}
                Monday - Saturday, 9:00 AM - 6:00 PM
              </p>

            </div>
          </div>

          {/* Careers */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Careers at eBay
            </h2>

            <p className="text-gray-500 leading-7 mb-5">
              Want to be part of something exciting? Explore
              opportunities to grow your career with our team.
            </p>

            <button
              onClick={() =>
                window.open(
                  "https://careers.ebayinc.com/",
                  "_blank"
                )
              }
              className="border border-black px-8 py-3 text-sm
              hover:bg-black hover:text-white transition-all duration-300"
            >
              Explore Careers
            </button>
          </div>

        </div>
      </div>

      {/* Why Contact Us */}
      <div className="mb-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

        <div className="border p-8">
          <h3 className="font-semibold text-gray-800 mb-3">
            Customer Support
          </h3>
          <p className="text-sm text-gray-500 leading-6">
            Our team is here to help with your orders and queries.
          </p>
        </div>

        <div className="border p-8">
          <h3 className="font-semibold text-gray-800 mb-3">
            Easy Communication
          </h3>
          <p className="text-sm text-gray-500 leading-6">
            Reach out to us whenever you need assistance.
          </p>
        </div>

        <div className="border p-8">
          <h3 className="font-semibold text-gray-800 mb-3">
            We're Here for You
          </h3>
          <p className="text-sm text-gray-500 leading-6">
            Your satisfaction is our priority.
          </p>
        </div>

      </div>

      {/* Newsletter */}
      <NewsLetterBox />

    </div>
  );
};

export default Contact;
