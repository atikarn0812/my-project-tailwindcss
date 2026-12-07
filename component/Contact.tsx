function Contact() {
  return (
    <>
      <section className="border border-slate-300 rounded-lg p-3 shadow-md">
        <form className="flex flex-col gap-y-2.5">
          <div className="flex flex-col md:flex-row gap-y-2.5 gap-x-3.5">
            <div className="flex flex-col w-full">
              <label>Name</label>
              <input
                className="border border-slate-300 rounded-md shadow-sm p-2"
                type="text"
                placeholder="Value"
              />
            </div>
            <div className="flex flex-col w-full">
              <label>Surname</label>
              <input
                className="border border-slate-300 rounded-md shadow-sm p-2"
                type="text"
                placeholder="Value"
              />
            </div>
          </div>
          <label>Email</label>
          <input
            className="border border-slate-300 rounded-md shadow-sm p-2"
            type="email"
            placeholder="Value"
          />
          <label>Message</label>
          <input
            className="border border-slate-300 rounded-md shadow-sm p-2"
            type="text"
            placeholder="Value"
          />
          <div className="py-2.5">
            <button
              type="submit"
              className="bg-green-600 w-full text-white p-2 rounded-lg transition duration-75 ease-out hover:scale-101 hover:bg-linear-to-r from-purple-400 via-blue-400 to-sky-400"
            >
              Submit
            </button>
          </div>
        </form>
      </section>
    </>
  );
}

export default Contact;
