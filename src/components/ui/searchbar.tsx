import React from "react";
import { Input } from "./input";
import { SearchIcon, UserPlus } from "lucide-react";

interface PageProps {
  text: string;
  placeholder: string;
  setText: (text: string) => void;
  inputType?: string;
  onClick?: () => void;
  pathName: string;
}

export default function SearchBar({
  text,
  placeholder,
  setText,
  inputType,
  onClick,
  pathName,
}: PageProps) {
  const isAddUserHidden = ![
    "/",
    "/diagnosis",
    "/diagnosis/edit",
    "/reception/add",
    "/reception/edit",
  ].includes(pathName);

  const isSearchDisabled = [
    "/reception/add",
    "/reception/edit",
    "/diagnosis/edit",
  ].includes(pathName);

  return (
    <div className="flex items-center justify-between mx-auto border border-primary rounded-xl">
      <SearchIcon size={20} className="text-primary mr-1" />
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="w-64 sm:w-72 md:w-80 lg:w-96 border-none"
        type={inputType}
        disabled={isSearchDisabled}
      />
      {isAddUserHidden && (
        <UserPlus
          size={24}
          className="text-primary ml-2 cursor-pointer hover:text-[#0f8bff]"
          onClick={onClick}
        />
      )}
    </div>
  );
}
