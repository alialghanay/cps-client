import CPSTable from "../ui/genral-table/table";

const DoctorsUi = () => {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-primary text-2xl font-bold my-4">سجل الأطباء :</h1>
      <CPSTable columns={[]} data={[]} />
    </div>
  );
};

export default DoctorsUi;
