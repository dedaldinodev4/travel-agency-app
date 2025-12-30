import React from "react";

type Props = {
  text: string;
  className: string;
  children?: any;
}

const Button:React.FC<Props> = ({ text, className, children }) => {
  return (
    <button
      className={`px-[15px] py-[10px] md:px-[22px] md:py-[15px] rounded-xl cursor-pointer whitespace-nowrap ${className}`}
    >
      {children || text}
    </button>
  );
};

export default Button;
