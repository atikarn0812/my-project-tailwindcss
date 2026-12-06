import React from "react";
import Image from "next/image";
import Link from "next/link";

function Herobar() {
  return (
    <div className="flex flex-col items-center md:grid md:grid-cols-12 py-5.5 gap-y-5">
      <div className="md:col-span-3">
        <Link
          href={
            "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2024/03/The_Rock_PROFILE--927b15797eefad54a3bca4d2a15e4921.png"
          }
          target="_blank"
        >
          <Image
            src={
              "https://scontent.fbkk13-2.fna.fbcdn.net/v/t39.30808-6/291332290_580501643437465_1289139750346224781_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=vvdPo2Nyeu4Q7kNvwFjMK7L&_nc_oc=AdreIs-6b1Zuf5GW9_iZZtjqmlhlySYXvDbGTNI4V5kJIXBpPychb3NK73TjWBThLhg&_nc_zt=23&_nc_ht=scontent.fbkk13-2.fna&_nc_gid=f570nq2rHjkY0xp__Xv0dA&_nc_ss=7b389&oh=00_AQUqZUBrCvmlT4zers5d2VYWyItoOcR2iIJDZPi3YVRt1Q&oe=6B19BF32"
            }
            alt="imgJohn"
            width={1980}
            height={1080}
            className="rounded-full w-50 h-50 object-cover"
          ></Image>
        </Link>
      </div>
      <div className="text-center flex flex-col gap-y-4 py-4 md:max-w-130 md:col-span-9 md:text-left  md:order-first  ">
        <h1 className="font-bold text-3xl mx-auto max-w-80 sm:max-w-none md:mx-0 md:text-4xl md:max-w-98">
          Hi, I am John, Creative Technologist
        </h1>
        <p className="min-w-85 text-base">
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
          sint. Velit officia consequat duis enim velit mollit. Exercitation
          veniam consequat sunt nostrud amet.
        </p>
        <div className="">
          <button className="bg-green-600 text-white rounded-lg p-2.5 hover:bg-linear-to-r from-purple-400 via-blue-400 to-sky-400 transition-transform duration-300 ease-out hover:scale-105">
            Download Resume
          </button>
        </div>
      </div>
    </div>
  );
}

export default Herobar;
