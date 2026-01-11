import { Link } from "react-router";
import textImageOne from "../../../../public/assets/images/hiking-slider-text-1.png";
import textImageTwo from "../../../../public/assets/images/hiking-slider-text-2-1.png";
// import binocular from "../../../assets/icons/binoculars.png";
// import mountainBg from "../../../assets/images/mountain-bg-2-2.jpg";
// import mountainBgTwo from "../../../assets/images/mountian-2.jpg";
// import backpacktwo from "../../../assets/icons/backpacktwo.png";
// import bgContact from "../../../assets/images/coffee.jpg";
// import { FaArrowRightLong } from "react-icons/fa6";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import "swiper/css";
// import FeatureCard from "../../../components/FeatureCard";
// import { GiBackpack, GiHiking, GiSwissArmyKnife } from "react-icons/gi";
// import { FaMapMarkedAlt } from "react-icons/fa";
// import TourCard from "../../../components/TourCard";
// import CountUp from "react-countup";
// import CountUp from "react-countup";
// import { RiDoubleQuotesL } from "react-icons/ri";
// import { FaStar } from "react-icons/fa";
const Home = () => {
  return (
    <>
      <section className="hiking-slider w-full lg:h-screen h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="flex items-center justify-center flex-col mt-15">
          <div className="flex items-start justify-center gap-10 mb-2 lg:mb-10">
            <img
              src={textImageOne}
              alt="slider text 1"
              className="w-35 lg:w-64"
              data-aos="fade-up"
            />
            <img
              src={textImageTwo}
              alt="slider text 2"
              className="w-40 lg:w-72"
              data-aos="fade-down"
            />
          </div>
          <div className="flex flex-wrap justify-center"></div>
          <div className="mt-10">
            <Link
              to="/tourlist"
              className="uppercase hover:bg-[#234076] hover:text-white bg-white text-blue-950 transition duration-500 px-6 py-5 rounded-4xl font-bold"
            >
              view all tours
            </Link>
          </div>
        </div>
      </section>
      <section className="tour-search-container mt-16 lg:mt-28 w-[86%] m-auto">
        <h3 className="title text-center text-3xl uppercase font-bold tracking-[1px] text-[#193555]">
          search for tour
        </h3>
        <div className="flex items-center flex-col md:flex-row md:items-end justify-between gap-6 w-full py-6 my-5 overflow-hidden">
          <div className="flex flex-col md:w-1/5 w-5/5">
            <select className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5">
              <option selected>activity</option>
              <option>hiking</option>
              <option>camping</option>
              <option>skiing</option>
            </select>
          </div>

          <div className="flex flex-col md:w-1/5 w-5/5">
            <select className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5">
              <option selected>destination</option>
              <option>italy</option>
              <option>switzerland</option>
              <option>norway</option>
            </select>
          </div>

          <div className="flex flex-col md:w-1/5 w-5/5">
            <select className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5">
              <option selected>duration</option>
              <option>1 week</option>
              <option>2 weeks</option>
              <option>1 month</option>
            </select>
          </div>

          <div className="flex flex-col md:w-1/5 w-5/5">
            <input
              type="date"
              className="bg-transparent capitalize text-gray-600 border-b-2 border-blue-900 focus:outline-none py-5"
            />
          </div>

          <button className="bg-[#1e3a8a] text-white font-bold px-6 py-4 uppercase text-sm md:w-1/5 w-5/5 cursor-pointer">
            search
          </button>
        </div>
      </section>
      {/* <section className="w-full grid lg:grid-cols-2 grid-row-2 gap-4 lg:mt-20 mt:16 min-h-[80vh]  overflow-hidden">
        <div className="left-about-content flex flex-col items-start justify-center gap-2 lg:px-24 px-6 py-6">
          <img src={binocular} alt="" />
          <h3 className="text-4xl uppercase mt-3 text-[#193555] font-bold relative py-6">
            why choose us
          </h3>
          <span className="text-[#687D8e]">
            We know the trails and the towns inside and out. We know the
            hoteliers and their rooms, and restauranteurs and their menus. We
            don’t guide on any route we haven’t done many times before. Our
            expertise gives you a richer, more enjoyable experience, and we will
            makes better use of your time.
            <br />
            <br />
            We provide a thorough and complete orientation, so you are fully
            prepared to make the most of your Swiss vacation or Alps hiking
            adventure. Your expert trip leader is with you for the entire trip.
          </span>
          <button className="flex items-center justify-center gap-3 mt-4 cursor-pointer py-3 px-6 rounded-4xl bg-[#234076]">
            <span className="capitalize text-lg font-semibold text-white">
              learn more
            </span>
            <FaArrowRightLong className="mt-1 text-white text-base" />
          </button>
        </div>
        <div>
          <img src={mountainBg} alt="" className="h-full" />
        </div>
      </section>
      <section className="features-section py-12 my-9">
        <div className="w-[86%] m-auto grid lg:grid-cols-4 grid-cols-1 gap-12">
          <FeatureCard
            title="20 Years Experiences"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={<GiHiking />}
          />
          <FeatureCard
            title="Lots of gears"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={<GiSwissArmyKnife />}
          />
          <FeatureCard
            title="Most completed map"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={<FaMapMarkedAlt />}
          />
          <FeatureCard
            title="Packing Advise"
            description="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated."
            icon={<GiBackpack />}
          />
        </div>
      </section>
      <section className="w-full grid lg:grid-cols-2 grid-row-2 gap-4 lg:mt-20 mt:16 min-h-[80vh]  overflow-hidden">
        <div>
          <img src={mountainBgTwo} alt="" className="h-full" />
        </div>
        <div className="left-about-content flex flex-col items-start justify-center gap-2 lg:px-24 px-6 py-6">
          <img src={backpacktwo} alt="" />

          <h3 className="text-4xl uppercase mt-3 text-[#193555] font-bold relative py-6">
            ABout Alps
          </h3>
          <span className="text-[#687D8e]">
            The Alps are the highest and most extensive mountain range system
            that lies entirely in Europe, separating Southern from Central and
            Western Europe and stretching approximately 1,200 kilometres across
            eight Alpine countries: France, Switzerland, Italy, Monaco,
            Liechtenstein, Austria, Germany, and Slovenia.
            <br />
            <br />
            To make the most of your vacation experience, you’ll want to plan
            your itinerary and activities to take advantage of the best weather
            and optimal conditions. Remember, the Alps is located at a latitude
            between 46° and 47° north.
          </span>
          <button className="flex items-center justify-center gap-3 mt-4 cursor-pointer py-3 px-6 rounded-4xl bg-[#234076]">
            <span className="capitalize text-lg font-semibold text-white">
              learn more
            </span>
            <FaArrowRightLong className="mt-1 text-white text-base" />
          </button>
        </div>
      </section>
      <section className="tour-carousel py-32 lg:my-20 my-6">
        <div className="lg:w-[86%] w-[90%] m-auto">
          <div>
            <h3 className="text-start text-4xl uppercase font-bold lg:tracking-[1px] tracking-[2px] text-[#193555]">
              find our popular tours
            </h3>
          </div>
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            slidesPerView={1}
            spaceBetween={40}
            className="mySwiper mt-16 lg:mt-20"
            breakpoints={{
              690: {
                slidesPerView: 2,
              },
              991: {
                slidesPerView: 3,
              },
            }}
          >
            <SwiperSlide>
              <TourCard />
            </SwiperSlide>
            <SwiperSlide>
              <TourCard />
            </SwiperSlide>
            <SwiperSlide>
              <TourCard />
            </SwiperSlide>
            <SwiperSlide>
              <TourCard />
            </SwiperSlide>
            <SwiperSlide>
              <TourCard />
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      <section className="counter flex flex-col items-center justify-center gap-2 overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between w-[90%] lg:w-[86%] m-auto my-24 gap-14 lg:gap-5 overflow-hidden">
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CountUp
              end={2000}
              duration={4}
              suffix="+"
              separator=""
              className="text-5xl font-extrabold text-[#193555]"
            />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CountUp
              end={30}
              duration={4}
              suffix="+"
              separator=""
              className="text-5xl font-extrabold text-[#193555]"
            />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CountUp
              end={1000}
              duration={4}
              suffix="+"
              separator=""
              className="text-5xl font-extrabold text-[#193555]"
            />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
          <div
            className="count-item flex flex-col items-center justify-center gap-6 py-6 px-5"
            data-aos="fade-down"
          >
            <CountUp
              end={2500}
              duration={4}
              suffix="+"
              separator=""
              className="text-5xl font-extrabold text-[#193555]"
            />
            <span className="text-2xl font-semibold text-[#96A2B0]">
              Awesome hikers
            </span>
          </div>
        </div>
        <span className="text-center text-xl font-semibold text-[#96A2B0]">
          Donec ullamcorper nulla non metus auctor fringilla. Sed posuere
          consectetur est at lobortis.
        </span>
      </section> */}
      {/* <section className="customer-slider my-28 py-15">
        <div className="lg:w-[86%] w-[90%] m-auto">
          <h3 className="title text-center lg:text-3xl text-2xl font-bold text-[#193555] uppercase tracking-widest">
            Customer Review
          </h3>
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            slidesPerView={1}
            spaceBetween={40}
            className="mySwiper mt-16 lg:mt-20"
            breakpoints={{
              690: {
                slidesPerView: 2,
              },
              991: {
                slidesPerView: 3,
              },
            }}
          >
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section> */}
      {/* <section className="customer-slider my-28 py-15">
        <div className="lg:w-[86%] w-[90%] m-auto">
          <h3 className="title text-center lg:text-3xl text-2xl font-bold text-[#193555] uppercase tracking-widest">
            Customer Review
          </h3>
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            slidesPerView={1}
            spaceBetween={40}
            className="mySwiper mt-16 lg:mt-20"
            breakpoints={{
              690: {
                slidesPerView: 2,
              },
              991: {
                slidesPerView: 3,
              },
            }}
          >
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="rounded-lg overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-5 bg-white py-14 px-8">
                <RiDoubleQuotesL className="text-[#193555] text-4xl" />
                <p className="text-start">
                  Donec ullamcorper nulla non metus auctor fringilla. Sed
                  posuere consectetur est at lobortis. Nullam id dolor id nibh
                  ultricies vehicula ut id elit. Praesent commodo cursus magna,
                  vel scelerisq.
                </p>
                <div className="flex items-center gap-7">
                  <div className="w-16 h-16 overflow-hidden rounded-full cursor-pointer  border-amber-600 border-[3px] ">
                    <img src="" alt="" className="w-full h-full" />
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <h6>John Smith</h6>
                    <div className="flex items-center">
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                      <FaStar className="text-sm text-amber-600" />
                    </div>
                    <span>Blogger</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section> */}
      {/* <section className="contact-form bg-[#FFA11A] grid md:grid-cols-2 grid-rows overflow-hidden">
        <div data-aos="fade-right">
          <img src={bgContact} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="lg:px-28 px-5 md:py-0 py-5 flex flex-col items-start justify-center gap-3">
          <h2
            className="text-2xl text-white font-bold tracking-widest uppercase"
            data-aos="fade-left"
          >
            Subscribe
          </h2>
          <p className="text-white text-sm md:text-base" data-aos="fade-left">
            To receive promotions and newsletter
          </p>
          <form
            className="flex items-center justify-between gap-5 w-full mt-6"
            data-aos="fade-left"
          >
            <input
              type="text"
              placeholder="your email address"
              className="border-b-2 outline-0 py-3 capitalize text-lg w-full"
            />
            <button
              type="submit"
              className="py-3 px-7 uppercase font-bold text-sm tracking-widest bg-[#193555] text-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section> */}
      {/* <section className="featured-card-container py-16 my-16">
        <div className="w-[90%] lg:w-[86%] m-auto overflow-hidden">
          <h3
            data-aos="fade-down"
            className="text-center md:text-3xl text-2xl uppercase font-bold tracking-[1px] text-[#193555] my-7"
          >
            We are featured in
          </h3>
          <div className="grid md:grid-cols-5 my-10 overflow-hidden">
            <div>
              <img src="" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section> */}
      {/* <section className="grid md:grid-cols-5 mt-10 overflow-hidden">
        <div className="overflow-hidden" data-aos="fade-down">
          <img src="" alt="" className="w-full h-full object-cover" />
        </div>
      </section> */}
    </>
  );
};

export default Home;
