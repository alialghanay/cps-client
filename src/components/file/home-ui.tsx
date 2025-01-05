import CPSTable from "@/components/ui/genral-table/table";

const HomeUi = () => {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-primary text-2xl font-bold my-4">
        سجل التقارير الطبية :
      </h1>
      <CPSTable columns={[]} data={[]} />
    </div>
  );
};

export default HomeUi;
