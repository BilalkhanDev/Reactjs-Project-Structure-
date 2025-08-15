import React, { useState, useEffect, useCallback } from "react";
import { debounce } from "lodash";
import { Input, InputGroup } from "components/input";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// Reusable SearchInput Component
const SearchInput = ({ placeholder = "Search..", delay = 600, onSearchChange }) => {
  const [search, setSearch] = useState(""); // Local search term state

  // Debounce the search input function
  const debouncedSearch = useCallback(
    debounce((value) => {
      onSearchChange(1,value); // Trigger onSearchChange when typing stops
    }, delay),
    [onSearchChange, delay]
  );

  // Handle search term change
  const handleSearchChange = (event) => {
    const sanitized = event.target.value.replace(/[+\-&%#$*]/g, "").trim(); // Sanitize input
    if (sanitized !== search) {
      setSearch(sanitized); // Update local state if the search term changes
      debouncedSearch(sanitized); // Call the debounced search function
    }
  };

  // Cleanup debounced function when the component unmounts
  useEffect(() => {
    return () => {
      debouncedSearch.cancel(); // Cancel pending debounced calls on unmount
    };
  }, [debouncedSearch]);

  return (
    <InputGroup className="w-72">
      <MagnifyingGlassIcon className="text-gray-400" />
      <Input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={handleSearchChange}
      />
    </InputGroup>
  );
};

export default SearchInput;
