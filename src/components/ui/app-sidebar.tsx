"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import sides from "@/lib/jsons/sidebar";
import { side, sideSubMenu } from "ui";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible";
import { ChevronLeft, DoorOpen } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";
import { useIsMobile } from "@/hooks/use-mobile";
import { userType as IUserType } from "next-auth";

export function AppSidebar() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [openCollapsible, setOpenCollapsible] = useState(false);
  const [filtteredSides, setFiltteredSides] = useState(sides);
  const { data } = useSession();
  const [userType, setUserType] = useState<IUserType>();
  useEffect(() => {
    if (data) {
      setUserType(data.user.userType);
      if (data.user.userType === "reception") {
        setFiltteredSides({
          sides: sides.sides.filter(
            (side) => side.title !== "الإدارة" && side.title !== "التشخيص"
          ),
          tools: sides.tools,
        });
      } else if (
        data.user.userType === "data_entry" ||
        data.user.userType === "sho"
      ) {
        setFiltteredSides({
          sides: sides.sides.filter(
            (side) => side.title !== "الإدارة" && side.title !== "الاستعلامات"
          ),
          tools: sides.tools,
        });
      }
    }
  }, [data]);
  if (!userType) return <></>;
  if (userType === "admin")
    return (
      <Sidebar side="right">
        {isMobile ? (
          <></>
        ) : (
          <SidebarHeader>
            <div className="flex items-center justify-around mt-8">
              <Image alt="logo" src="/logo.png" width={50} height={50} />
              <h2 className="text-base">نظام علم الامراض - CPS</h2>
            </div>
          </SidebarHeader>
        )}
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>لوحة التحكم</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filtteredSides.sides.map((item: side | sideSubMenu) => {
                  if ("url" in item) {
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          variant={"default"}
                          asChild
                          isActive={item.url === pathname}
                        >
                          <a href={item.url}>
                            <item.icon />
                            <span>{item.title}</span>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  } else {
                    return (
                      <SidebarMenuItem key={item.title}>
                        <Collapsible
                          open={openCollapsible}
                          onOpenChange={setOpenCollapsible}
                        >
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton>
                              <ChevronLeft
                                className={clsx(
                                  "transition-transform duration-300",
                                  {
                                    "-rotate-90": openCollapsible,
                                  }
                                )}
                              />
                              <item.icon />
                              <span>{item.title}</span>
                            </SidebarMenuButton>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {item.items.map((subItem) => (
                                <SidebarMenuSubItem key={subItem.title}>
                                  <SidebarMenuButton
                                    variant={"default"}
                                    asChild
                                  >
                                    <a href={subItem.url}>
                                      <span>{subItem.title}</span>
                                    </a>
                                  </SidebarMenuButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </Collapsible>
                      </SidebarMenuItem>
                    );
                  }
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>الأدوات</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sides.tools.map((item: side) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      variant={"default"}
                      asChild
                      isActive={item.url === pathname}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu className="mb-4">
            <SidebarMenuItem>
              <SidebarMenuButton
                variant={"default"}
                asChild
                onClick={() => signOut()}
              >
                <div className="cursor-pointer">
                  <DoorOpen />
                  <span>تسجيل الخروج</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    );
  return (
    <Sidebar side="right">
      {isMobile ? (
        <></>
      ) : (
        <SidebarHeader>
          <div className="flex items-center justify-around mt-8">
            <Image alt="logo" src="/logo.png" width={50} height={50} />
            <h2 className="text-base">نظام علم الامراض - CPS</h2>
          </div>
        </SidebarHeader>
      )}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>لوحة التحكم</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filtteredSides.sides.map((item: side | sideSubMenu) => {
                if ("url" in item) {
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        variant={"default"}
                        asChild
                        isActive={item.url === pathname}
                      >
                        <a href={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>الأدوات</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sides.tools.map((item: side) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    variant={"default"}
                    asChild
                    isActive={item.url === pathname}
                  >
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu className="mb-4">
          <SidebarMenuItem>
            <SidebarMenuButton
              variant={"default"}
              asChild
              onClick={() => signOut()}
            >
              <div className="cursor-pointer">
                <DoorOpen />
                <span>تسجيل الخروج</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
