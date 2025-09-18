import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { FaChevronUp } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import { Faq } from "./Faq";

export const Question = ({openedIndex, setOpenedIndex, id, title, info }) => {
  const [isOpen, setIsOpen] = useState(false);

  console.log(isOpen);

  useEffect(()=>{
    if (openedIndex != id){
        setIsOpen(false)
    }
  },[openedIndex])

  const futi = (id)=>{
    setOpenedIndex(id)
    setIsOpen(!isOpen)
  }

  return (
    <>
      <div onClick={()=>futi(id)} className="border border-amber-100 rounded-2xl  shadow-sm hover:bg-amber-50 cursor-pointer">
        <div className="flex justify-between p-4 items-center">
          <span>{title}</span>
          <span style={{cursor:'pointer'}}>{isOpen ? <FaChevronDown /> : <FaChevronUp />}</span>
        </div>
        {(isOpen && openedIndex == id) && <div className="p-4 border-t border-gray-100">{info}</div>}
      </div>
    </>
  );
};
