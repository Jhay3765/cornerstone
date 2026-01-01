import React from "react";

export default function Section() {
  return (
    <section className="bg-white overflow-hidden ">
      <h2 className="text-4xl font-extrabold -rotate-2 leading-tight  text-black md:text-8xl mt-12 text-right px-4 mb-36 tracking-tighter">
        There’s a Place for <span className="text-amber-400">Everyone</span>{" "}
        Here
      </h2>
      <div className="mx-auto lg:px-36 px-6">
        <div className="">
          {/* Editorial Copy */}
          <div className=" text-center  w-fit mx-auto max-w-4xl">
            <p className="mt-6 text-4xl font-bold leading-tight text-black">
              <span className="text-cyan-500">“Following Jesus.</span>{" "}
              <span className="text-cyan-500">Being Good News.</span>{" "}
              <span className="text-cyan-500">Making Disciples.”</span> This
              simple mission statement is a way of expressing our conviction
              that Christianity is ultimately a{" "}
              <span className="text-cyan-500">lifestyle</span> and not just a
              set of beliefs or doctrines.
            </p>

            <div
              className=" w-fit mx-auto mt-12 cursor-pointer  hover:opacity-90 transition

              border
    
   
   
    rounded-full
    bg-amber-400
    px-7
    py-3
    text-base
    font-semibold
 
  "
            >
              Plan Your Visit
            </div>
          </div>
          <img src="/sub2.png" alt="" />
          <img src="/sub3.png" alt="" />
        </div>
      </div>
    </section>
  );
}
