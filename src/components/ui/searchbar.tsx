import React from "react";
import { Input } from "./input";
import { SearchIcon, UserPlus } from "lucide-react";

interface PageProps {
  text: string;
  placeholder: string;
  setText: (text: string) => void;
  inputType?: string;
  onClick?: () => void;
}

export default function SearchBar({
  text,
  placeholder,
  setText,
  inputType,
  onClick,
}: PageProps) {
  return (
    <div className="flex items-center justify-between mx-auto border border-primary rounded-xl">
      <SearchIcon size={20} className="text-primary mr-1" />
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="w-64 sm:w-72 md:w-80 lg:w-96 border-none"
        type={inputType}
      />
      <UserPlus
        size={24}
        className="text-primary ml-2 cursor-pointer hover:text-[#0f8bff]"
        onClick={onClick}
      />
    </div>
  );
}
