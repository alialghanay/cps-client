const nameJoiner = (nameObj: {
  firstName?: string;
  middleName?: string;
  lastName?: string;
}) => {
  const { firstName, middleName, lastName } = nameObj;
  return [firstName, middleName, lastName].filter(Boolean).join(" ");
};

export default nameJoiner;
