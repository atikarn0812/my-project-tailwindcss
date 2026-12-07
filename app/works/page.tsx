import { FeaturedWorks } from "@/utils/FeaturedWorks";
import Image from "next/image";
import Link from "next/link";

function works() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 flex flex-col">
      <h1 className="font-bold text-4xl py-8 text-green-600">Work</h1>
      {FeaturedWorks.map((item) => (
        <Link
          href={item.href}
          key={item.id}
          target="_blank"
          className="flex flex-col py-3 gap-y-3 md:grid md:grid-cols-12  border-b border-slate-300 transition duration-75 ease-out hover:scale-102"
        >
          <Image
            src={item.image}
            alt={item.title}
            width={1980}
            height={1080}
            className="col-span-3 w-full md:w-50 h-40 object-cover rounded-lg"
          />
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
      ))}
      <div className="w-full mx-auto md:max-w-4xl"></div>
    </div>
  );
}

export default works;
