import Spinner from "@/components/ui/spinner";

export default function Loading() {
  return (
    <main className="flex justify-center items-center h-screen">
      <Spinner size="xl" />
    </main>
  );
}
