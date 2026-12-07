import Link from "next/link";
import React from "react";
import Image from "next/image";
import { FeaturedWorks } from "@/utils/FeaturedWorks";

function Workblog() {
  return (
    <div className="py-5.5">
      <p className="font-semibold text-center md:text-left">Featured works</p>
      {FeaturedWorks.map(
        (item, index) =>
          index !== 3 && (
            <Link
              key={index}
              href={item.href}
              target="_blank"
              className="flex flex-col py-3 gap-y-3 md:grid md:grid-cols-12  border-b border-slate-300 transition duration-75 ease-out hover:scale-102"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={1980}
                height={1080}
                className="col-span-3 h-40 md:w-45 md:h-30 border object-cover rounded-lg"
              ></Image>
              <div className="col-span-9 flex flex-col gap-y-2.5">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <div className="flex gap-2.5">
                  <p className="text-white bg-green-600 rounded-lg py-0.5 px-3 text-sm">
                    {item.year}
                  </p>
                  <p className="opacity-80">{item.category}</p>
                </div>
                <p>{item.description}</p>
              </div>
            </Link>
          ),
      )}
    </div>
  );
}

export default Workblog;
