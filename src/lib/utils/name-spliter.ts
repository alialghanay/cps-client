const nameSpliter = (str: string) => {
  const names = str.split(" ");
  console.log(names);
  switch (names.length) {
    case 1:
      return {
        firstName: names[0],
        middleName: "",
        lastName: "",
      };
    case 2:
      return {
        firstName: names[0],
        middleName: "",
        lastName: names[1],
      };
    case 3:
      return {
        firstName: names[0],
        middleName: names[1],
        lastName: names[2],
      };
    default:
      return {
        firstName: "",
        middleName: "",
        lastName: "",
      };
  }
};
export default nameSpliter;
