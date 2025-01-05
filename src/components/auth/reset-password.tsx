"use client";
import { useAppSelector } from "@/hooks/redux-hooks";
import StepOne from "./reset-password/step-one";
import Spinner from "../ui/spinner";
import StepTwo from "./reset-password/step-two";
import StepThree from "./reset-password/step-three";

const ResetPassword = () => {
  const { isLoading, Error, forgetPassword } = useAppSelector(
    (state) => state.user
  );
  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="lg" />
      </div>
    );
  else if (Error)
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="text-red-500">{Error}</span>
      </div>
    );
  else if (forgetPassword && forgetPassword.step === 2) return <StepTwo />;
  else if (forgetPassword && forgetPassword.step === 3) return <StepThree />;
  else return <StepOne />;
};

export default ResetPassword;
