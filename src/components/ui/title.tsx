import { ItitleProps } from "ui";

const Title = ({ title }: ItitleProps) => {
  return (
    <div className="flex justify-between items-center">
      <h1 className="text-primary">{title}</h1>
    </div>
  );
};

export default Title;
