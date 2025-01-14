"use client";

import Image from "next/image";
import { SidebarTrigger } from "./sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSession } from "next-auth/react";
import SearchBar from "./searchbar";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { setSearch, openDialog } from "@/lib/features/ui/slice";
import { User } from "lucide-react";
import { usePathname } from "next/navigation";

const Header = () => {
  const dispatch = useAppDispatch();
  const { search } = useAppSelector((state) => state.ui);
  const isMobile = useIsMobile();
  const { data } = useSession();
  const user = data?.user;
  const pathName = usePathname();

  const handleSearch = (text: string) => {
    dispatch(setSearch(text));
  };

  const handleOnClick = () => {
    dispatch(openDialog());
  };
  if (isMobile)
    return (
      <header className="flex flex-col items-center jsutify-center gap-4">
        <div className="flex items-center justify-between gap-8 p-4 bg-gradient shadow-lg rounded-md m-1">
          <SidebarTrigger
            variant={"ghost"}
            className="border shadow-sm"
            iconSize={24}
          />
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white">
              نظام علم الامراض - CPS
            </h2>
            <Image
              alt="logo"
              src="/logo.png"
              width={50}
              height={50}
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        </div>
        <div>
          <SearchBar
            text={search || ""}
            placeholder="االبحث"
            setText={handleSearch}
            onClick={handleOnClick}
            pathName={pathName}
          />
        </div>
      </header>
    );
  return (
    <header className="flex items-center justify-between p-4 border-b-2 shadow-lg border-primary">
      <SearchBar
        text={search || ""}
        placeholder="االبحث"
        setText={handleSearch}
        onClick={handleOnClick}
        pathName={pathName}
      />
      <div className="flex items-center gap-4 text-primary">
        مرحباً, {user && user.name}
        <User size={24} />
      </div>
    </header>
  );
};

export default Header;
