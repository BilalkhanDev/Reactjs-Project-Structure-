import { useState, useEffect } from "react";
import { Input, InputGroup } from "components/input";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const SearchBar = ({ onSearch, delay = 600, placeholder = "Search" }) => {
  const [term, setTerm] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(term);
    }, delay);

    return () => clearTimeout(handler);
  }, [term, delay, onSearch]);

  return (
    <InputGroup className="w-72">
      <MagnifyingGlassIcon className="text-gray-400" />
      <Input
        name="search"
        placeholder={placeholder}
        aria-label="Search"
        className="placeholder:text-gray-400"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
    </InputGroup>
  );
};

export default SearchBar;
