"use client";

import { useAppContext } from "@/context/app.context";

const Filter = () => {
  const { termToSearch, setTermToSearch } = useAppContext();

  return (
    <div className="w-full flex justify-center pt-12">
      <input
        type="text"
        value={termToSearch}
        onChange={e => setTermToSearch(e.target.value)}
        className="border rounded w-1/3 p-2 bg-white max-lg:w-2/3"
        placeholder="Search for games..."
      />
    </div>
  );
};

export default Filter;
