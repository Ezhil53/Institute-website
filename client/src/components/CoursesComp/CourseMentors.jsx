import React from "react";

const CourseMentors = ({ course }) => {

  if (!course?.mentors?.length) return null;

  return (
    <section className="relative w-full overflow-hidden bg-black py-16 sm:py-16">

      <div className="pointer-events-none absolute left-1/2 top-10 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-[#ffac26]/[0.045] blur-[120px]" />


      {/* Header */}

      <div className="relative mx-auto mb-10 max-w-7xl px-5 text-center sm:mb-14">

        <p className="font-onest font-semibold uppercase text-gray">
          {course.name} Course
        </p>

        <h2 className="my-2 font-bebas text-4xl">
          LEARN FROM{" "}  INDUSTRY MENTORS
        </h2>

        <p className="mx-auto mt-3 max-w-2xl font-onest text-sm leading-7 text-white/45 sm:text-base">
          Learn filmmaking and storytelling directly from experienced
          professionals who bring real-world industry experience into
          the classroom.
        </p>

      </div>


      {/* Mentor Cards */}

      {/* <div 
      className="relative mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-5 sm:flex-row sm:items-stretch"
      > */}
      {/* “ */}
      {/* <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3" > */}

      <div className="relative mx-auto flex max-w-6xl flex-wrap items-stretch justify-center gap-6 px-5">
        {course.mentors.map((mentor, index) => (
          <div key={index} className="group h-[350px] w-full max-w-[260px] [perspective:1200px] sm:h-[330px]">

            <div className=" relative  h-full w-full rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] " >

              <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111] [backface-visibility:hidden]">

                <img
                  src={mentor.image}
                  alt={mentor.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">

                  <h3 className="font-bebas text-3xl text-white">
                    {mentor.name}
                  </h3>

                  <p className="mt-1 font-onest text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#ffac26]">
                    {mentor.role}
                  </p>
                </div>
              </div>

              <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ffac26]/30 bg-[#111] p-4 [backface-visibility:hidden] [transform:rotateY(180deg)] " >

                <div>
                  <h3 className="font-bebas text-4xl text-white">
                    {mentor.name}
                  </h3>
                  <div className="mt-2 h-[2px] w-14 bg-[#ffac26]" />
                  <p className="mt-3 font-onest text-xs font-semibold uppercase tracking-[0.12em] text-white/65">
                    {mentor.role}
                  </p>
                </div>

                <p className="font-onest text-xs leading-6 text-white/55">
                  {mentor.details}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseMentors;