import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";

const Diagnosis = () => {
  const { control } = useFormContext();
  return (
    <form className="my-2 space-y-8 grid grid-cols-2 md:grid-cols-3 gap-4">
      <h1 className="text-primary text-2xl font-bold col-span-2 md:col-span-3">
        التشخيص:
      </h1>
      <FormField
        control={control}
        name="diagnosis.macroscopic"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-left">Gross examinitaion :</FormLabel>
            <FormControl>
              <textarea className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="diagnosis.microscopic"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-left">Microscopically :</FormLabel>
            <FormControl>
              <textarea className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="diagnosis.diagnosis"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-left">Diagnosis :</FormLabel>
            <FormControl>
              <textarea className="bg-white text-black" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </form>
  );
};

export default Diagnosis;
