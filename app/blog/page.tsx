import { blogs } from "@/utils/blogs";

function page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 flex flex-col">
      <h1 className="font-bold text-4xl py-8 text-green-600">Blog</h1>
      {blogs.map((item) => (
        <div
          key={item.id}
          className="py-3 border-b border-slate-300 flex flex-col gap-y-2"
        >
          <h3 className="text-2xl font-semibold">{item.title}</h3>
          <div className="flex gap-2.5">
            <p className="border-r pr-3">{item.date}</p>
            <p className="text-slate-500">{item.category}</p>
          </div>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default page;
