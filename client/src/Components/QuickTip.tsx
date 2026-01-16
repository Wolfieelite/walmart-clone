import React from "react";
import { FaAngleDown } from "react-icons/fa6";
function QuickTip() {
  return (
    <button className="bg-blue-800 flex justify-center items-center rounded-full p-0.5 ">
      <div>
        <img
          src="https://i5.walmartimages.com/dfw/4ff9c6c9-ad46/k2-_0a671c38-d307-447c-835e-7904ab143c26.v1.png"
          width={32}
          height={32}
        />
      </div>
      <div className="text-left">
        <p>Pickup or delivery?</p>
        <p>Sf, 94102 &#8226; San Leandro Store</p>
      </div>

      <div>
          <FaAngleDown color="white" size={16} />
      </div>
    </button>
  );
}

export default QuickTip;
