"use client";

import Image from "next/image";
import { SidebarTrigger } from "./sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSession } from "next-auth/react";
import SearchBar from "./searchbar";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { setSearch } from "@/lib/features/ui/slice";
import { UserCircle } from "lucide-react";

const Header = () => {
  const dispatch = useAppDispatch();
  const { search } = useAppSelector((state) => state.ui);
  const isMobile = useIsMobile();
  const { data } = useSession();
  const user = data?.user;
  console.log(user);

  const handleSearch = (text: string) => {
    dispatch(setSearch(text));
  };
  if (isMobile)
    return (
      <header className="flex flex-col items-center jsutify-center gap-4">
        <div className="flex items-center justify-between p-4 bg-primary w-full">
          <SidebarTrigger
            variant={"default"}
            className="border"
            iconSize={24}
          />
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white">
              نظام علم الامراض - CPS
            </h2>
            <Image alt="logo" src="/logo.png" width={50} height={50} />
          </div>
        </div>
        <div>
          <SearchBar
            text={search || ""}
            placeholder="االبحث"
            setText={handleSearch}
          />
        </div>
      </header>
    );
  return (
    <header className="flex items-center justify-between p-4 border-b-2 border-primary">
      <SearchBar
        text={search || ""}
        placeholder="االبحث"
        setText={handleSearch}
      />
      <div className="flex items-center gap-4">
        {user && user.name}
        <UserCircle size={24} />
      </div>
    </header>
  );
};

export default Header;
