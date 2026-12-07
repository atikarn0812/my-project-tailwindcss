import Contact from "@/component/Contact";

function contact() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 flex flex-col">
      <h1 className="font-bold text-4xl py-8 text-green-600">Contact</h1>
      <Contact />
    </div>
  );
}

export default contact;
