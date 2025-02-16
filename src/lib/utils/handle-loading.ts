import { toast } from "sonner";
import { State } from "state";

const handleLoading = (state: State) => {
  state.isLoading = true;
  toast.loading("جاري تحميل ...");
  state.Error = null;
};

export default handleLoading;
