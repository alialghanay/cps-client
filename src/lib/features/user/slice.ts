import { createSlice } from "@reduxjs/toolkit";
import { UserState } from "state";
import { ForgetPassword } from "./action";
import { toast } from "sonner";

const initialState: UserState = {
  isLoading: false,
  Error: null,
  forgetPassword: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearError: (state) => {
      state.Error = null;
    },
    clearForgetPassword: (state) => {
      state.forgetPassword = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(ForgetPassword.pending, (state, action) => {
      state.isLoading = true;
      state.Error = null;
      action.meta.arg.step === 1 && toast.loading("جاري إرسال الرمز");
      action.meta.arg.step === 2 && toast.loading("جاري التحقق من الرمز");
      action.meta.arg.step === 3 && toast.loading("جاري تغيير كلمة المرور");
    });
    builder.addCase(ForgetPassword.fulfilled, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      switch (action.meta.arg.step) {
        case 1:
          state.forgetPassword = {
            step: 2,
            requestData: {
              step: 2,
              email: action.meta.arg.email,
              username: action.meta.arg.username,
              user_type: action.meta.arg.user_type,
              otp_code: "",
            },
            responseData: action.payload,
          };
          toast.success("تم إرسال الرمز بنجاح");
          break;
        case 2:
          state.forgetPassword = {
            step: 3,
            requestData: {
              step: 3,
              token: "",
              new_password: "",
              repeat_password: "",
            },
            responseData: action.payload,
          };
          toast.success("تم التحقق من الرمز بنجاح");
          break;
        case 3:
          state.forgetPassword = null;
          toast.success("تم تغيير كلمة المرور بنجاح");
          break;
        default:
          break;
      }
    });
    builder.addCase(ForgetPassword.rejected, (state, action) => {
      state.isLoading = false;
      toast.dismiss();
      const error = "البيانات المدخلة غير صحيحة";
      toast.error(error);
      state.Error = error;
    });
  },
});

export default userSlice.reducer;
export const { clearError, clearForgetPassword } = userSlice.actions;
