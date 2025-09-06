import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-8 mt-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-8">
        
        {/* Left Section */}
        <div className="flex flex-col items-center sm:items-start space-y-2 text-sm">
          <a href="#" className="cursor-pointer hover:font-bold transition-all">Help</a>
          <a href="#" className="cursor-pointer hover:font-bold transition-all">Privacy</a>
          <p className="text-xs text-gray-400 text-center sm:text-left">
            © {new Date().getFullYear()} MyTodo App. All rights reserved.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center sm:items-end space-y-2 text-sm">
          <h2 className="text-lg font-semibold mb-2">Contact Us</h2>
          <p>
            Email:{" "}
            <a
              href="mailto:bhattshashank41@gmail.com"
              className="hover:text-white"
            >
              bhattshashank41@gmail.com
            </a>
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mt-2">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shashankbhatt41/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#0078d4"
                  d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z"
                ></path>
                <path
                  fill="#fff"
                  d="M12,19h5v17h-5V19z M14.485,17h-0.028C12.965,17,12,15.888,12,14.499C12,13.08,12.995,12,14.514,12
                  c1.521,0,2.458,1.08,2.486,2.499C17,15.887,16.035,17,14.485,17z M36,36h-5v-9.099c0-2.198-1.225-3.698-3.192-3.698
                  c-1.501,0-2.313,1.012-2.707,1.99C24.957,25.543,25,26.511,25,27v9h-5V19h5v2.616C25.721,20.5,26.85,19,29.738,19
                  c3.578,0,6.261,2.25,6.261,7.274L36,36L36,36z"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
