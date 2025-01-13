import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import ComboBox from "@/components/ui/combobox";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppSelector } from "@/hooks/redux-hooks";
import { Input } from "@/components/ui/input";

const ClinicDataForm = () => {
  const { control } = useFormContext();
  const { medcalFacilityNames, departmentsNames } = useAppSelector(
    (state) => state.management
  );

  return (
    <form className="my-2 space-y-8 grid grid-cols-2 md:grid-cols-3 gap-4">
      <h1 className="text-primary text-2xl font-bold col-span-2 md:col-span-3">
        البيانات السريرية:
      </h1>
      <FormField
        control={control}
        name="clinicData.medicalFacility"
        render={({ field }) => (
          <FormItem>
            <FormLabel>المرفق الطبي</FormLabel>
            <FormControl>
              <ComboBox
                data={medcalFacilityNames.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                placeholder="اختر المرفق الطبي"
                name="المرفق الطبي"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="clinicData.department"
        render={({ field }) => (
          <FormItem>
            <FormLabel>القسم</FormLabel>
            <FormControl>
              <ComboBox
                data={departmentsNames.map((item) => ({
                  label: item.name,
                  value: item.id.toString(),
                }))}
                value={field.value?.toString() ?? ""}
                onChange={(t) => field.onChange(parseInt(t))}
                placeholder="اختر القسم"
                name="القسم"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="clinicData.doctor"
        render={({ field }) => (
          <FormItem>
            <FormLabel>الطبيب المراجع</FormLabel>
            <FormControl>
              <Input {...field} type="text" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="clinicData.histroy"
        render={({ field }) => (
          <FormItem className="col-span-2 md:col-span-3">
            <FormLabel>التاريخ المرضي (histroy):</FormLabel>
            <FormControl>
              <textarea
                {...field}
                dir="ltr"
                className="w-full h-24 p-2 border border-gray-300 rounded-md"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        <FormField
          control={control}
          name="clinicData.hivStatus"
          render={({ field }) => (
            <FormItem className="flex items-center justify-center gap-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
              </FormControl>
              <FormLabel>هل المريض مصاب بفايروس نقص المناعة (HIV) ؟</FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="clinicData.hcvStatus"
          render={({ field }) => (
            <FormItem className="flex items-center justify-center gap-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
              </FormControl>
              <FormLabel>
                هل المريض مصاب بفايروس التهاب الكبد ج (HCV) ؟
              </FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="clinicData.hbvStatus"
          render={({ field }) => (
            <FormItem className="flex items-center justify-center gap-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
              </FormControl>
              <FormLabel>
                هل المريض مصاب بفايروس التهاب الكبد ب (HBV) ؟
              </FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </form>
  );
};

export default ClinicDataForm;
