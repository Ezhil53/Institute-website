import React from "react";
import BooksTable from "./BooksTable";

export default function Books() {
  return (
    <>
      <section>
        <h1 className="text-2xl font-semibold">Book Orders Dashboard</h1>
        <div className="mt-4">
          <BooksTable />
        </div>
      </section>
    </>
  );
}
