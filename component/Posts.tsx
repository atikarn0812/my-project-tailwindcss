import React from "react";
import Link from "next/link";
import { blogs } from "@/utils/blogs";

function Posts() {
  return (
    <div className="flex flex-col gap-y-2.5 py-5.5">
      <div className="flex justify-center md:justify-between">
        <p className="font-semibold">Recent posts</p>
        <Link
          href={"/blog"}
          className="hidden text-green-600 md:block duration-75 ease-out hover:bg-linear-to-r from-purple-400 via-blue-400 to-sky-400 hover:bg-clip-text hover:text-transparent transition-transform hover:scale-105"
        >
          View all
        </Link>
      </div>
      <div className="grid md:grid-cols-12 gap-3 ">
        <div className="md:col-span-6  p-3.5 flex flex-col bg-white">
          {blogs.map(
            (item, index) =>
              index === 0 && (
                <div key={item.id} className="flex flex-col gap-y-3">
                  <h3 className="font-bold text-2xl">{item.title}</h3>
                  <div className="flex gap-2.5">
                    <p className="border-r pr-2.5">{item.date}</p>
                    <p>{item.category}</p>
                  </div>
                  <p className="text-sm">{item.description}</p>
                </div>
              ),
          )}
        </div>
        <div className="md:col-span-6  p-3.5 flex flex-col gap-y-2 bg-white">
          {blogs.map(
            (item, index) =>
              index === 1 && (
                <div key={item.id} className="flex flex-col gap-y-3">
                  <h3 className="font-bold text-2xl">{item.title}</h3>
                  <div className="flex gap-2.5">
                    <p className="border-r pr-2.5">{item.date}</p>
                    <p>{item.category}</p>
                  </div>
                  <p className="text-sm">{item.description}</p>
                </div>
              ),
          )}
        </div>
      </div>
    </div>
  );
}

export default Posts;
