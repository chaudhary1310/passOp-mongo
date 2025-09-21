import React from "react";

const Footer = () => {
  return (
    <div className="  fixed bottom-0 w-full bg-purple-300 flex flex-col justify-center items-center text-white">
      <div className="logo text-white text-2xl font-bold">
        <span className="text-green-700"> &lt; </span>
        <span>Pass</span> <span className="text-green-700"> Op /&gt; </span>
      </div>
      <div className="flex gap-2 ">
        Created with{" "}
        <lord-icon
          src="https://cdn.lordicon.com/nvsfzbop.json"
          trigger="morph"
          state="morph-slider"
          colors="primary:#c71f16,secondary:#08a88a"
          
        ></lord-icon>{" "}
        by Sumit
      </div>
    </div>
  );
};

export default Footer;
