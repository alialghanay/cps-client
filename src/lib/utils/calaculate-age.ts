// method to calaculate age form date of birth

const CalaculateAge = (birthDate: string) => {
  const today = new Date();
  const birthDateInMs = new Date(birthDate).getTime();
  const todayInMs = today.getTime();
  const differenceInMs = todayInMs - birthDateInMs;
  const differenceInDays = differenceInMs / (1000 * 60 * 60 * 24);
  const differenceInYears = Math.floor(differenceInDays / 365.25);
  return differenceInYears;
};

export default CalaculateAge;
