import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import DefaultInputs from "./DefaultInputs";

export default function Createform() {
  return (
    <>
      <section className="max-w-4xl mx-auto">

        <div className="mt-5">
          <div className=" w-full mx-auto">
            <DefaultInputs />
          </div>
        </div>
      </section>
    </>
  );
}
