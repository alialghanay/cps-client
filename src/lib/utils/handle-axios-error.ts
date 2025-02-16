import { isAxiosError } from "axios";
import { toast } from "sonner";
import { State } from "state";

export const handleAxiosError = (state: State, action: { error: unknown }) => {
  state.isLoading = false;
  toast.dismiss();

  console.log(action.error);
  if (isAxiosError(action.error)) {
    const responseData = action.error.response?.data;
    let errorMessage = "An error occurred";
    if (typeof responseData === "string") {
      errorMessage = responseData;
    } else if (responseData?.detail) {
      errorMessage = responseData.detail;
    } else if (responseData?.errors) {
      errorMessage = Object.values(responseData.errors).flat().join(", ");
    } else if (Array.isArray(responseData)) {
      errorMessage = responseData.join(", ");
    } else if (responseData && typeof responseData === "object") {
      errorMessage = JSON.stringify(responseData);
    } else {
      errorMessage = action.error.message || "Unknown error";
    }

    toast.error(errorMessage);
    state.Error = errorMessage;
  } else {
    const fallbackError = (action.error as Error)?.message || "حدث خطأ ما"; // Arabic: "An error occurred"
    toast.error(fallbackError);
    state.Error = fallbackError;
  }
};
