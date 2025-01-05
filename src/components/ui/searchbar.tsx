import React from "react";
import { FaPlus, FaSearch } from "react-icons/fa";
import { Input } from "./input";
import { Button } from "./button";
import { SearchIcon } from "lucide-react";

interface PageProps {
  text: string;
  placeholder: string;
  setText: (text: string) => void;
  inputType?: string;
}

export default function SearchBar({
  text,
  placeholder,
  setText,
  inputType,
}: PageProps) {
  return (
    <div className="flex items-center gap-5 mx-auto border border-primary rounded-md p-2">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="w-64 sm:w-72 md:w-80 lg:w-96 border-none"
        type={inputType}
      />
      <SearchIcon size={24} className="text-primary" />
    </div>
  );
}
