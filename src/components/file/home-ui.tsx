import CPSTable from "@/components/ui/general-table/table";

const HomeUi = () => {
  return (
    <div className="flex flex-col gap-4 mt-8">
      <h1 className="text-primary text-2xl font-bold my-4 lg:mr-12">
        سجل التقارير الطبية :
      </h1>
      <CPSTable columns={[]} data={[]} />
    </div>
  );
};

export default HomeUi;
