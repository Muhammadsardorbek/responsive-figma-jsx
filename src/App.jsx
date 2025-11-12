import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import img from "./images/Highlighted NFT.png";
import img2 from "./images/Primary Photo Placeholder.png";
import img3 from "./images/Secondary Photo Placeholder.png";
import img4 from "./images/Secondary Photo Placeholder (1).png";
import img5 from "./images/Number of additional NFTs.png";
import img6 from "./images/Avatar.png";
import img7 from "./images/Primary Photo Placeholder (1).png";
import img8 from "./images/Secondary Photo Placeholder (2).png";
import img9 from "./images/Secondary Photo Placeholder (3).png";
import img10 from "./images/Avatar (1).png";
import img11 from "./images/Primary Photo Placeholder (2).png";
import img12 from "./images/Secondary Photo Placeholder (4).png";
import img13 from "./images/Secondary Photo Placeholder (5).png";
import img14 from "./images/Avatar (2).png";
import img15 from "./images/Artist Avatar (1).png";
import img16 from "./images/Artist Avatar (2).png";
import img17 from "./images/Artist Avatar (3).png";
import img18 from "./images/Artist Avatar (4).png";
import img19 from "./images/Artist Avatar (5).png";
import img20 from "./images/Artist Avatar (6).png";
import img21 from "./images/Artist Avatar (7).png";
import img22 from "./images/Artist Avatar (8).png";
import img23 from "./images/Artist Avatar (12).png";
import img24 from "./images/Artist Avatar (10).png";
import img25 from "./images/Artist Avatar (11).png";
import img26 from "./images/Artist Avatar (13).png";
import img27 from "./images/Category Card.png";
import img28 from "./images/Category Card (1).png";
import img29 from "./images/Category Card (2).png";
import img30 from "./images/Category Card (3).png";
import img31 from "./images/Category Card (4).png";
import img32 from "./images/Category Card (5).png";
import img33 from "./images/Category Card (6).png";
import img34 from "./images/Category Card (7).png";
import img35 from "./images/NFT Card.png";
import img36 from "./images/NFT Card (1).png";
import img37 from "./images/NFT Card (2).png";
import img38 from "./images/mushrooms.png";
import img39 from "./images/Icon.png";
import img40 from "./images/Icon (1).png";
import img41 from "./images/Icon (2).png";
import img42 from "./images/Photo.png";

export default function App() {
  return (
    <Fragment>
      {/* HEADER */}

      <header className="flex items-center justify-center lg:gap-[100px] sm:gap-[40px] lg:px-[115px] lg:py-[80px] md:px-[72px] md:py-[80px] sm:px-[30px] sm:py-[40px] lg:flex-row md:flex-row sm:flex-col">
        <div className="text flex flex-col items-start gap-[20px] lg:w-[506px] md:w-[330px]">
          <h1 className="lg:text-[67px] md:text-[38px] sm:text-[28px] font-[600] lg:leading-[75px] md:leading-[45px] sm:leading-[35px]">
            Discover digital art & Collect NFTs
          </h1>
          <p className="lg:text-[22px] md:text-[16px] font-[400]">
            NFT marketplace UI created with Anima for Figma. Collect, buy and
            sell art from more than 20k NFT artists.
          </p>
          <Link id="link" to="">
            <button className="w-[224px] h-[60px] rounded-[20px] bg-[#A259FF] text-[16px] font-[600] flex items-center justify-center gap-[12px]">
              <span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M6.17053 12.4491C6.28055 12.7763 6.10451 13.1307 5.77734 13.2407C4.71792 13.597 4.15489 14.4863 3.85373 15.3907C3.73414 15.7498 3.66189 16.0955 3.61848 16.3814C3.90434 16.338 4.25006 16.2657 4.60917 16.1461C5.51355 15.845 6.4029 15.2819 6.75916 14.2225C6.86918 13.8954 7.2236 13.7193 7.55078 13.8293C7.87795 13.9394 8.05399 14.2938 7.94396 14.621C7.4096 16.21 6.08801 16.9712 5.00411 17.3321C4.45655 17.5144 3.94395 17.6045 3.5698 17.6493C3.38182 17.6719 3.22641 17.6833 3.116 17.6891C3.06074 17.6921 3.01658 17.6936 2.98505 17.6943C2.96928 17.6947 2.95666 17.6949 2.94737 17.6951L2.93596 17.6952L2.93217 17.6952L2.93077 17.6952L2.93019 17.6952C2.92993 17.6952 2.92969 17.6952 2.92969 17.0702C2.30469 17.0702 2.30469 17.0699 2.30469 17.0697L2.30469 17.0691L2.30469 17.0677L2.30471 17.0639L2.30481 17.0525C2.30493 17.0432 2.30514 17.0306 2.30553 17.0148C2.30631 16.9833 2.30782 16.9391 2.31072 16.8839C2.31653 16.7735 2.32797 16.618 2.35052 16.4301C2.3954 16.0559 2.48542 15.5433 2.66776 14.9958C3.0287 13.9119 3.78989 12.5903 5.37891 12.0559C5.70608 11.9459 6.0605 12.1219 6.17053 12.4491ZM2.92969 17.0702H2.30469C2.30469 17.4154 2.58451 17.6952 2.92969 17.6952V17.0702Z"
                    fill="white"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M16.5462 3.454C15.8208 3.34937 14.0351 3.30996 12.2076 5.13747L7.34482 10.0002L10 12.6554L14.8627 7.79265C16.6903 5.96514 16.6508 4.17945 16.5462 3.454ZM16.7275 2.21721C15.7298 2.07276 13.5058 2.07151 11.3237 4.25359L6.019 9.55827C5.90179 9.67548 5.83594 9.83446 5.83594 10.0002C5.83594 10.166 5.90179 10.3249 6.019 10.4422L9.55806 13.9812C9.80214 14.2253 10.1979 14.2253 10.4419 13.9812L15.7466 8.67653C17.9287 6.49445 17.9275 4.27046 17.783 3.27276C17.7465 3.00574 17.6235 2.75797 17.4329 2.56734C17.2422 2.37671 16.9945 2.25376 16.7275 2.21721Z"
                    fill="white"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.4219 8.49243C14.7671 8.49243 15.0469 8.77225 15.0469 9.11743V14.1643L15.0468 14.1732C15.0421 14.5015 14.9085 14.8147 14.6749 15.0452L12.1526 17.5753C11.9925 17.7352 11.792 17.8486 11.5724 17.9035C11.3529 17.9584 11.1225 17.9527 10.906 17.8869C10.6895 17.8212 10.4948 17.6978 10.3429 17.5301C10.1911 17.3625 10.0875 17.1569 10.0433 16.9351C10.0433 16.935 10.0434 16.9353 10.0433 16.9351L9.38719 13.6622C9.31934 13.3237 9.5387 12.9944 9.87714 12.9265C10.2156 12.8587 10.545 13.078 10.6128 13.4165L11.2692 16.6909L13.7969 14.1554V9.11743C13.7969 8.77225 14.0767 8.49243 14.4219 8.49243Z"
                    fill="white"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M5.82698 4.95307L5.83588 4.953H10.8828C11.2279 4.953 11.5078 5.23282 11.5078 5.578C11.5078 5.92318 11.2279 6.203 10.8828 6.203H5.84472L5.83967 6.20816L5.83964 6.20813L3.30933 8.73063L3.3103 8.73082L6.58373 9.38707C6.92218 9.45492 7.14154 9.78429 7.07369 10.1227C7.00584 10.4612 6.67647 10.6805 6.33803 10.6127L3.06556 9.95663C3.06537 9.95659 3.06518 9.95655 3.065 9.95652C2.84325 9.91232 2.63764 9.8088 2.47006 9.65699C2.30235 9.50504 2.17903 9.31042 2.11327 9.09387C2.04751 8.87733 2.04176 8.647 2.09665 8.42745C2.15154 8.2079 2.265 8.00737 2.42493 7.84725L2.42587 7.84631L2.42587 7.84632L4.95498 5.32502C5.18549 5.09139 5.49869 4.95774 5.82698 4.95307Z"
                    fill="white"
                  />
                </svg>
              </span>
              Get started
            </button>
          </Link>
          <div className="p">
            <p className="font-mono lg:text-[28px] md:text-[22px] sm:text-[22px] font-[700] flex lg:gap-[100px] md:gap-[40px] sm:gap-[30px]">
              240k+ <p>100k+</p> <p>240k+</p>
            </p>
            <p className="lg:text-[24px] md:text-[16px] sm:text-[16px] font-[400] flex lg:gap-[65px] md:gap-[30px] sm:gap-[25px]">
              Total Sale <p>Auctions</p> <p>Artists</p>
            </p>
          </div>
        </div>
        <Link id="link" to="artist">
          <img
            className="lg:min-w-[510px] lg:h-[510px] md:min-w-[330px] md:min-h-[330px] sm:min-w-[315px] sm:min-h-[315px]"
            src={img}
            alt=""
          />
        </Link>
      </header>

      {/* SECTION */}

      <section className="">
        <div className="section-1 flex flex-col items-center lg:px-[117px] lg:py-[80px] md:px-[72px] sm:px-[30px] sm:py-[40px]">/artist
          <div className="text md:w-full sm:w-[315px]">
            <h1 className="lg:text-[38px] sm:text-[28px] font-[600]">
              Trending Collection
            </h1>
            <p className="lg:text-[22px] sm:text-[16px] font-[400]">
              Checkout our weekly updated trending collection.
            </p>
          </div>
          <div className="img flex lg:flex-row md:flex-row gap-[30px] lg:mt-[60px] sm:mt-[40px]">
            <div className="mini-img flex flex-col gap-[15px]">
              <Link to="">
                <img
                  className="md:w-[330px] md:h-[330px] sm:w-[315px] sm:h-[315px]"
                  id="link"
                  src={img2}
                  alt=""
                />
              </Link>
              <div className="small-img flex gap-[15px]">
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img3}
                    alt=""
                  />
                </Link>
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img4}
                    alt=""
                  />
                </Link>
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img5}
                    alt=""
                  />
                </Link>
              </div>
              <div className="text flex flex-col gap-[10px]">
                <h1 className="text-[22px] font-[600]">DSGN Animals</h1>
                <span className="flex gap-[12px]">
                  <Link to="/artist">
                    <img id="link" src={img6} alt="" />
                  </Link>
                  <h6 className="text-[16px] font-[400]">MrFox</h6>
                </span>
              </div>
            </div>
            <div className="mini-img-2 lg:flex-col gap-[15px] md:block sm:hidden">
              <Link to="">
                <img
                  className="md:w-[330px] md:h-[330px] sm:w-[315px] sm:h-[315px]"
                  id="link"
                  src={img7}
                  alt=""
                />
              </Link>
              <div className="small-img flex gap-[15px]">
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img8}
                    alt=""
                  />
                </Link>
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img9}
                    alt=""
                  />
                </Link>
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img5}
                    alt=""
                  />
                </Link>
              </div>
              <div className="text flex flex-col gap-[10px]">
                <h1 className="text-[22px] font-[600]">Magic Mushrooms</h1>
                <span className="flex gap-[12px]">
                  <Link to="/artist">
                    <img id="link" src={img10} alt="" />
                  </Link>
                  <h6 className="text-[16px] font-[400]">Shroomie</h6>
                </span>
              </div>
            </div>
            <div className="mini-img-3 lg:flex flex-col gap-[15px] sm:hidden">
              <Link to="">
                <img
                  className="md:w-[330px] md:h-[330px] sm:w-[315px] sm:h-[315px]"
                  id="link"
                  src={img11}
                  alt=""
                />
              </Link>
              <div className="small-img flex gap-[15px]">
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img12}
                    alt=""
                  />
                </Link>
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img13}
                    alt=""
                  />
                </Link>
                <Link to="">
                  <img
                    className="md:w-[100px] md:h-[100px] sm:h-[95px] sm:w-[95px]"
                    id="link"
                    src={img5}
                    alt=""
                  />
                </Link>
              </div>
              <div className="text flex flex-col gap-[10px]">
                <h1 className="text-[22px] font-[600]">Disco Machines</h1>
                <span className="flex gap-[12px]">
                  <Link to="/artist">
                    <img id="link" src={img14} alt="" />
                  </Link>
                  <h6 className="text-[16px] font-[400]">BeKind2Robots</h6>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="section-2 lg:mt-0 sm:mt-[0px] lg:px-[117px] lg:py-[80px] md:px-[72px] sm:px-[30px] sm:py-[40px]">
          <div className="text flex flex-col">
            <h1 className="lg:text-[38px] sm:text-[28px] font-[600]">
              Top creators
            </h1>
            <div className="p flex justify-between items-center md:flex-row sm:flex-col sm:gap-[30px] md:gap-0">
              <p className="lg:text-[22px] sm:text-[16px] font-[400]">
                Checkout Top Rated Creators on the NFT Marketplace
              </p>
              <Link to="">
                <button
                  id="link"
                  className="flex items-center justify-center gap-[12px] text-[16px] font-[600] md:w-[247px] h-[60px] sm:w-[315px] rounded-[20px] border-[2px] border-[#A259FF]"
                >
                  <span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M6.17053 12.4491C6.28055 12.7763 6.10451 13.1307 5.77734 13.2408C4.71792 13.597 4.15489 14.4864 3.85373 15.3908C3.73414 15.7499 3.66189 16.0956 3.61848 16.3814C3.90434 16.338 4.25006 16.2658 4.60917 16.1462C5.51355 15.845 6.4029 15.282 6.75916 14.2226C6.86918 13.8954 7.2236 13.7194 7.55078 13.8294C7.87795 13.9394 8.05399 14.2938 7.94396 14.621C7.4096 16.21 6.08801 16.9712 5.00411 17.3322C4.45655 17.5145 3.94395 17.6045 3.5698 17.6494C3.38182 17.672 3.22641 17.6834 3.116 17.6892C3.06074 17.6921 3.01658 17.6936 2.98505 17.6944C2.96928 17.6948 2.95666 17.695 2.94737 17.6951L2.93596 17.6952L2.93217 17.6952L2.93077 17.6952L2.93019 17.6952C2.92993 17.6952 2.92969 17.6952 2.92969 17.0702C2.30469 17.0702 2.30469 17.07 2.30469 17.0697L2.30469 17.0692L2.30469 17.0678L2.30471 17.064L2.30481 17.0526C2.30493 17.0433 2.30514 17.0306 2.30553 17.0149C2.30631 16.9833 2.30782 16.9392 2.31072 16.8839C2.31653 16.7735 2.32797 16.6181 2.35052 16.4301C2.3954 16.056 2.48542 15.5434 2.66776 14.9958C3.0287 13.9119 3.78989 12.5903 5.37891 12.056C5.70608 11.9459 6.0605 12.122 6.17053 12.4491ZM2.92969 17.0702H2.30469C2.30469 17.4154 2.58451 17.6952 2.92969 17.6952V17.0702Z"
                        fill="#A259FF"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M16.5462 3.45394C15.8208 3.34931 14.0351 3.3099 12.2076 5.13741L7.34482 10.0002L10 12.6553L14.8627 7.79259C16.6903 5.96508 16.6508 4.17939 16.5462 3.45394ZM16.7275 2.21715C15.7298 2.0727 13.5058 2.07145 11.3237 4.25353L6.019 9.55821C5.90179 9.67542 5.83594 9.83439 5.83594 10.0002C5.83594 10.1659 5.90179 10.3249 6.019 10.4421L9.55806 13.9812C9.80214 14.2252 10.1979 14.2252 10.4419 13.9812L15.7466 8.67647C17.9287 6.49439 17.9275 4.2704 17.783 3.2727C17.7465 3.00567 17.6235 2.75791 17.4329 2.56728C17.2422 2.37665 16.9945 2.2537 16.7275 2.21715Z"
                        fill="#A259FF"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M14.422 8.49243C14.7672 8.49243 15.047 8.77225 15.047 9.11743V14.1643L15.0469 14.1732C15.0423 14.5015 14.9086 14.8147 14.675 15.0452L12.1527 17.5753C11.9926 17.7352 11.7921 17.8486 11.5725 17.9035C11.353 17.9584 11.1227 17.9527 10.9061 17.8869C10.6896 17.8212 10.495 17.6978 10.343 17.5301C10.1912 17.3625 10.0877 17.1569 10.0435 16.9351C10.0434 16.935 10.0435 16.9353 10.0435 16.9351L9.38731 13.6622C9.31946 13.3237 9.53882 12.9944 9.87727 12.9265C10.2157 12.8587 10.5451 13.078 10.6129 13.4165L11.2694 16.6909L13.797 14.1554V9.11743C13.797 8.77225 14.0768 8.49243 14.422 8.49243Z"
                        fill="#A259FF"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M5.82698 4.95307L5.83588 4.953H10.8828C11.2279 4.953 11.5078 5.23282 11.5078 5.578C11.5078 5.92318 11.2279 6.203 10.8828 6.203H5.84472L5.83967 6.20816L5.83964 6.20813L3.30933 8.73063L3.3103 8.73082L6.58373 9.38707C6.92218 9.45492 7.14154 9.78429 7.07369 10.1227C7.00584 10.4612 6.67647 10.6805 6.33803 10.6127L3.06556 9.95663C3.06537 9.95659 3.06518 9.95655 3.065 9.95652C2.84325 9.91232 2.63764 9.8088 2.47006 9.65699C2.30235 9.50504 2.17903 9.31042 2.11327 9.09387C2.04751 8.87733 2.04176 8.647 2.09665 8.42745C2.15154 8.2079 2.265 8.00737 2.42493 7.84725L2.42587 7.84631L2.42587 7.84632L4.95498 5.32502C5.18549 5.09139 5.49869 4.95774 5.82698 4.95307Z"
                        fill="#A259FF"
                      />
                    </svg>
                  </span>
                  View Rankings
                </button>
              </Link>
            </div>
          </div>
          <div className="cards md:mt-[60px] sm:mt-[40px] grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-x-[30px] gap-y-[30px]">
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <img
                  className="lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]"
                  src={img15}
                  alt=""
                />
                <div className="text">
                  <h2 className="text-[22px] font-[600]">GravityOne</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <img
                  className="lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]"
                  src={img16}
                  alt=""
                />
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Juanie</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <img
                  className="lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]"
                  src={img17}
                  alt=""
                />
                <div className="text">
                  <h2 className="text-[22px] font-[600]">BlueWhale</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <img
                  className="lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]"
                  src={img18}
                  alt=""
                />
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Mr Fox</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <img
                  className="lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]"
                  src={img19}
                  alt=""
                />
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Shroomie</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img20}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Robotica</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img21}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">RustyRobot</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img22}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Animakid</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img23}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Keepitreal</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img24}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Dotgu</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img25}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">Ghiblier</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/artist">
              <div
                id="link"
                className="card bg-[#3B3B3B] rounded-[20px] flex lg:flex-col sm:flex-row items-center justify-center lg:text-center sm:text-left gap-[20px] lg:w-[240px] lg:h-[238px] md:w-[330px] sm:h-[100px] sm:w-[315px]"
              >
                <div className="flex justify-center items-center lg:w-[110px] lg:h-[120px] sm:w-[60px] sm:h-[60px]">
                  <img
                    className="max-w-full max-h-full object-contain"
                    src={img26}
                    alt=""
                  />
                </div>
                <div className="text">
                  <h2 className="text-[22px] font-[600]">DigiLab</h2>
                  <p className="text-[16px] font-[400] text-[#858584]">
                    Total Sales: <b className="text-white">34.53 ETH</b>
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
        <div className="section-3 lg:mt-0 sm:mt-[0px] lg:px-[117px] lg:py-[80px] md:px-[72px] sm:px-[30px] sm:py-[40px]">
          <h1 className="lg:text-[38px] sm:text-[28px] font-[600]">
            Browse Categories
          </h1>
          <div className="img grid md:grid-cols-4 sm:grid-cols-2 place-items-center gap-y-[30px] lg:mt-[60px] sm:mt-[40px]">
            <Link to="">
              <img className="card-img" id="link" src={img27} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img28} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img29} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img30} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img31} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img32} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img33} alt="" />
            </Link>
            <Link to="">
              <img className="card-img" id="link" src={img34} alt="" />
            </Link>
          </div>
        </div>
        <div className="section-4 lg:mt-[20px] sm:mt-[0px] lg:px-[117px] lg:py-[80px] md:px-[72px] sm:px-[30px] sm:py-[40px]">
          <div className="text flex flex-col">
            <h1 className="lg:text-[38px] sm:text-[28px] font-[600]">
              Discover More NFTs
            </h1>
            <div className="p flex justify-between items-center md:flex-row sm:flex-col sm:gap-[30px] md:gap-0">
              <p className="lg:text-[22px] sm:text-[16px] font-[400]">
                Explore new trending NFTs
              </p>
              <Link to="">
                <button
                  id="link"
                  className="flex items-center justify-center gap-[12px] text-[16px] font-[600] md:w-[187px] h-[60px] sm:w-[315px] rounded-[20px] border-[2px] border-[#A259FF]"
                >
                  <span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M2.83931 6.74556C4.3292 5.25567 6.66714 3.75 10 3.75C13.3329 3.75 15.6708 5.25567 17.1607 6.74556C17.9038 7.4887 18.4397 8.23076 18.7906 8.78809C18.9664 9.06724 19.0966 9.30146 19.184 9.4683C19.2277 9.55176 19.2608 9.61849 19.2835 9.66569C19.2949 9.6893 19.3037 9.70804 19.3099 9.72157L19.3174 9.7379L19.3197 9.74306L19.3206 9.74487L19.3209 9.74558C19.321 9.74588 19.3211 9.74616 18.75 10C19.3211 10.2538 19.321 10.2541 19.3209 10.2544L19.3206 10.2551L19.3197 10.2569L19.3174 10.2621L19.3099 10.2784C19.3037 10.292 19.2949 10.3107 19.2835 10.3343C19.2608 10.3815 19.2277 10.4482 19.184 10.5317C19.0966 10.6985 18.9664 10.9328 18.7906 11.2119C18.4397 11.7692 17.9038 12.5113 17.1607 13.2544C15.6708 14.7443 13.3329 16.25 10 16.25C6.66714 16.25 4.3292 14.7443 2.83931 13.2544C2.09617 12.5113 1.5603 11.7692 1.20939 11.2119C1.03362 10.9328 0.903373 10.6985 0.815984 10.5317C0.772267 10.4482 0.739205 10.3815 0.716476 10.3343C0.705109 10.3107 0.696319 10.292 0.690066 10.2784L0.682582 10.2621L0.680256 10.2569L0.679445 10.2551L0.679127 10.2544C0.678993 10.2541 0.678868 10.2538 1.25 10C0.678868 9.74616 0.678993 9.74588 0.679127 9.74558L0.679445 9.74487L0.680256 9.74306L0.682582 9.7379L0.690066 9.72157C0.696319 9.70804 0.705109 9.6893 0.716476 9.66569C0.739205 9.61849 0.772267 9.55176 0.815984 9.4683C0.903373 9.30146 1.03362 9.06724 1.20939 8.78809C1.5603 8.23076 2.09617 7.4887 2.83931 6.74556ZM1.25 10L0.678868 9.74616C0.607044 9.90777 0.607044 10.0922 0.678868 10.2538L1.25 10ZM1.94882 10C2.02235 10.1377 2.12794 10.3248 2.26718 10.5459C2.58033 11.0433 3.06008 11.7074 3.72319 12.3706C5.0458 13.6932 7.08286 15 10 15C12.9171 15 14.9542 13.6932 16.2768 12.3706C16.9399 11.7074 17.4197 11.0433 17.7328 10.5459C17.8721 10.3248 17.9777 10.1377 18.0512 10C17.9777 9.86227 17.8721 9.67524 17.7328 9.4541C17.4197 8.95674 16.9399 8.29255 16.2768 7.62944C14.9542 6.30683 12.9171 5 10 5C7.08286 5 5.0458 6.30683 3.72319 7.62944C3.06008 8.29255 2.58033 8.95674 2.26718 9.4541C2.12794 9.67524 2.02235 9.86227 1.94882 10ZM18.75 10L19.3211 10.2538C19.393 10.0922 19.393 9.90777 19.3211 9.74616L18.75 10Z"
                        fill="#A259FF"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5ZM6.25 10C6.25 7.92893 7.92893 6.25 10 6.25C12.0711 6.25 13.75 7.92893 13.75 10C13.75 12.0711 12.0711 13.75 10 13.75C7.92893 13.75 6.25 12.0711 6.25 10Z"
                        fill="#A259FF"
                      />
                    </svg>
                  </span>
                  See All
                </button>
              </Link>
            </div>
          </div>
          <div className="nft-card lg:mt-[60px] sm:mt-[40px] grid place-items-center sm:gap-y-[20px] lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
            <Link to="">
              <img
                className="md:w-[330px] md:h-[469px] sm:w-[315px] sm:h-[402px]"
                id="link"
                src={img35}
                alt=""
              />
            </Link>
            <Link to="">
              <img
                className="md:w-[330px] md:h-[469px] sm:w-[315px] sm:h-[402px]"
                id="link"
                src={img36}
                alt=""
              />
            </Link>
            <Link to="">
              <img
                className="lg:block md:hidden sm:block md:w-[330px] md:h-[469px] sm:w-[315px] sm:h-[402px]"
                id="link"
                src={img37}
                alt=""
              />
            </Link>
          </div>
        </div>
        <div
          className="w-full px-0 py-0 h-[640px] md:mt-[20px] sm:mt-[40px] bg-cover bg-center"
          style={{ backgroundImage: `url(${img38})` }}
        ></div>
        <div className="section-5 lg:px-[117px] lg:py-[80px] md:px-[72px] sm:px-[30px] sm:py-[40px]">
          <div className="text md:w-full sm:w-[315px]">
            <h1 className="lg:text-[38px] sm:text-[28px] font-[600]">
              How it works
            </h1>
            <p className="lg:text-[22px] sm:text-[16px] font-[400]">
              Find out how to get started
            </p>
          </div>
          <div className="cards lg:mt-[48px] sm:mt-[40px] flex md:flex-row sm:flex-col items-center justify-center md:gap-[30px] sm:gap-[20px]">
            <div className="card flex gap-[15px] items-center md:flex-col sm:flex-row lg:w-[330px] lg:h-[439px] md:w-[210px] md:h-[320px] sm:w-[315px] sm:h-[157px] bg-[#3B3B3B] rounded-[20px] px-[30px]">
              <img
                className="lg:w-[250px] lg:h-[250px] md:w-[160px] md:h-[160px] sm:w-[100px] sm:h-[100px]"
                src={img39}
                alt=""
              />
              <div className="card-text md:text-center sm:text-left flex flex-col gap-[10px]">
                <h3 className="lg:text-[22px] sm:text-[16px] font-[600]">
                  Setup Your wallet
                </h3>
                <p className="lg:text-[16px] sm:text-[12px] font-[400]">
                  Set up your wallet of choice. Connect it to the Animarket by
                  clicking the wallet icon in the top right corner.
                </p>
              </div>
            </div>
            <div className="card flex gap-[15px] items-center md:flex-col sm:flex-row lg:w-[330px] lg:h-[439px] md:w-[210px] md:h-[320px] sm:w-[315px] sm:h-[157px] bg-[#3B3B3B] rounded-[20px] px-[30px]">
              <img
                className="lg:w-[250px] lg:h-[250px] md:w-[160px] md:h-[160px] sm:w-[100px] sm:h-[100px]"
                src={img40}
                alt=""
              />
              <div className="card-text md:text-center sm:text-left flex flex-col gap-[10px]">
                <h3 className="lg:text-[22px] sm:text-[16px] font-[600]">
                  Create Collection
                </h3>
                <p className="lg:text-[16px] sm:text-[12px] font-[400]">
                  Upload your work and setup your collection. Add a description,
                  social links and floor price.
                </p>
              </div>
            </div>
            <div className="card flex gap-[15px] items-center md:flex-col sm:flex-row lg:w-[330px] lg:h-[439px] md:w-[210px] md:h-[320px] sm:w-[315px] sm:h-[157px] bg-[#3B3B3B] rounded-[20px] px-[30px]">
              <img
                className="lg:w-[250px] lg:h-[250px] md:w-[160px] md:h-[160px] sm:w-[100px] sm:h-[100px]"
                src={img41}
                alt=""
              />
              <div className="card-text md:text-center sm:text-left flex flex-col gap-[10px]">
                <h3 className="lg:text-[22px] sm:text-[16px] font-[600]">
                  Start Earning
                </h3>
                <p className="lg:text-[16px] sm:text-[12px] font-[400]">
                  Choose between auctions and fixed-price listings. Start
                  earning by selling your NFTs or trading others.
                </p>
              </div>
            </div>
          </div>
          <div className="big-card mt-[100px] w-full lg:h-[430px] md:h-[360px] rounded-[20px] md:bg-[#3B3B3B] flex items-center justify-center sm:flex-col md:flex-row gap-[50px] lg:px-[60px] lg:py-[60px] md:px-[30px] md:py-[40px">
            <img
              className="lg:w-[425px] lg:h-[310px] md:w-[300px] md:h-[280px] sm:w-[315px] sm:h-[255px]"
              src={img42}
              alt=""
            />
            <div className="text">
              <div className="mini-text md:w-full sm:w-[315px]">
                <h1 className="lg:text-[38px] sm:text-[28px] font-[600]">
                  Join our weekly <br /> digest
                </h1>
                <p className="lg:text-[22px] sm:text-[16px] font-[400]">
                  Get exclusive promotions & updates <br /> straight to your
                  inbox.
                </p>
                <div className="input mt-[40px] flex flex-col gap-[16px]">
                  <input
                    className="lg:w-[425px] outline-none lg:h-[60px] md:w-[300px] rounded-[20px] px-[20px] text-[16px] font-[400] text-[#2B2B2B] sm:h-[46px] sm:w-[315px]"
                    type="text"
                    placeholder="Enter your email here"
                  />
                  <button
                    id="link"
                    className="relative z-50 lg:top-[-76px] lg:left-[215px] sm:top-[0px] sm:left-0 flex items-center justify-center gap-[12px] lg:w-[211px] lg:h-[60px] md:w-[300px] sm:h-[46px] sm:w-[315px] rounded-[20px] text-[16px] font-[600] bg-[#A259FF]"
                  >
                    <span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M1.875 4.375C1.875 4.02982 2.15482 3.75 2.5 3.75H17.5C17.8452 3.75 18.125 4.02982 18.125 4.375V15C18.125 15.3315 17.9933 15.6495 17.7589 15.8839C17.5245 16.1183 17.2065 16.25 16.875 16.25H3.125C2.79348 16.25 2.47554 16.1183 2.24112 15.8839C2.0067 15.6495 1.875 15.3315 1.875 15V4.375ZM3.125 5V15H16.875V5H3.125Z"
                          fill="white"
                        />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M2.03928 3.95268C2.27253 3.69823 2.66788 3.68104 2.92233 3.91428L10 10.4021L17.0777 3.91428C17.3321 3.68104 17.7275 3.69823 17.9607 3.95268C18.194 4.20713 18.1768 4.60248 17.9223 4.83573L10.4223 11.7107C10.1834 11.9298 9.81663 11.9298 9.57768 11.7107L2.07768 4.83573C1.82323 4.60248 1.80604 4.20713 2.03928 3.95268Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
}
