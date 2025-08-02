import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ServiceCard = ({ title, desc, img, delay }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      className="bg-[#eaf7e1] border border-[#d7ebd3] p-6 rounded-xl shadow-md text-center 
        hover:shadow-xl hover:shadow-[#1a7749] hover:-translate-y-2.5 duration-300 transition"
    >
      <h3 className="text-xl text-amber-950 font-bold mb-3">{title}</h3>
      <img
        src={img}
        alt={title}
        className="w-full h-40 object-cover rounded-md mb-4"
      />
      <p className="text-gray-600">{desc}</p>
    </div>
  );
};

export default ServiceCard;
