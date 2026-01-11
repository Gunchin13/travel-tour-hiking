import tourCardImage from "../../assets/images/pamela-saunders-384317-unsplash-400x285.jpg";
import { FaRegClock, FaStar } from "react-icons/fa";
const TourCard = () => {
  return (
    <div className="overflow-hidden bg-white flex flex-col cursor-pointer">
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={tourCardImage}
          alt=""
          className="object-cover w-full h-full"
        />
      </div>
      <div className="flex flex-col px-5 py-6 gap-3">
        <span className="text-neutral-950 font-bold text-lg">
          Tour du Mont Blanc Express
        </span>
        <div className="flex items-end justify-start gap-3">
          <FaRegClock className="text-xl text-[#234076]" />
          <span className="text-gray-600 text-base">9 Days / 8 Nights</span>
        </div>
        <div className="flex items-center gap-1.5">
          <FaStar className="text-[#ffa11a]"/>
          <FaStar className="text-[#ffa11a]"/>
          <FaStar className="text-[#ffa11a]"/>
          <FaStar className="text-[#ffa11a]"/>
          <FaStar className="text-[#ffa11a]"/>
        </div>
        <div className="flex flex-col gap-1 justify-end items-end w-full">
          <span className="line-through text-[#AAAAAA]">$600</span>
          <span className="text-[#234076] font-bold text-xl">$1400</span>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
