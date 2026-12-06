import Herobar from "@/component/Herobar";
import Posts from "@/component/Posts";
import Newswork from "@/component/Newswork";
import Contact from "@/component/Contact";

function page() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl px-4  ">
        <div className="w-full mx-auto md:max-w-4xl  ">
          <Herobar />
        </div>
      </div>
      <div className=" bg-sky-100/70">
        <div className="w-full mx-auto md:max-w-4xl">
          <Posts />
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 ">
        <div className="w-full mx-auto md:max-w-4xl">
          <Newswork />
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default page;
