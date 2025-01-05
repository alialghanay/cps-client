import Header from "./header";
import { SidebarProvider } from "./sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
// import SideBar from "./sidebar";

interface PageContinerProps {
  children: React.ReactNode;
}

const PageContiner = ({ children }: PageContinerProps) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <Header />
        {children}
      </main>
    </SidebarProvider>
  );
};

export default PageContiner;
