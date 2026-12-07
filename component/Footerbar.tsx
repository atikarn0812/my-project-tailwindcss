import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import Link from "next/link";

function Footerbar() {
  return (
    <div className="flex flex-col">
      <div className="flex justify-center gap-5 py-5">
        <Link href={"/"}>
          <FaFacebookSquare
            size={30}
            className="transition-transform duration-75 ease-out hover:scale-105 hover:text-blue-900"
          />
        </Link>
        <Link href={"/"}>
          <FaInstagram
            size={30}
            className="transition-transform duration-75 ease-out hover:scale-105 hover:text-pink-500"
          />
        </Link>
        <Link href={"/"}>
          <FaTwitter
            size={30}
            className="transition-transform duration-75 ease-out hover:scale-105 hover:text-sky-500"
          />
        </Link>
        <Link href={"/"}>
          <FaLinkedin
            size={30}
            className="transition-transform duration-75 ease-out hover:scale-105 hover:text-sky-900"
          />
        </Link>
      </div>
      <p className="text-center text-green-600">
        Copyright ©2020 All rights reserved
      </p>
    </div>
  );
}
export default Footerbar;
