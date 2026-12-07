import Herobar from "@/component/Herobar";
import Posts from "@/component/Posts";
import Workblog from "@/component/Workblog";
import Contact from "@/component/Contact";

function page() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl px-4  ">
        <Herobar />
      </div>
      <div className=" bg-green-100/70">
        <div className="w-full mx-auto md:max-w-4xl px-4">
          <Posts />
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl px-4 ">
        <div className="w-full mx-auto md:max-w-4xl">
          <Workblog />
          <p className="text-center font-semibold py-2.5">Contact Me</p>
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default page;
