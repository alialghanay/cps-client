import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TriangleAlert } from "lucide-react";
import { Button } from "../button";
import { IWarningDialogProps } from "ui";

const WarningDialog = <T,>({
  open,
  onOpenChange,
  processDescription,
  onSubmit,
  item,
}: IWarningDialogProps<T>) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-screen overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
            <span dir="ltr">! تحذير</span>
            <TriangleAlert className="text-yellow-200" />
          </DialogTitle>
          <DialogDescription>هذا الإجراء لا يمكن التراجع عنه</DialogDescription>
        </DialogHeader>
        <div className="">هل أنت متأكد من أنك تريد {processDescription}؟</div>
        <DialogFooter className="flex justify-end items-center gap-4">
          {/* two buttons one for submit and the other for cancel */}
          <Button
            onClick={() => {
              if (item && onSubmit) onSubmit(item);
              onOpenChange(false);
            }}
            variant="destructive"
          >
            <span>تأكيد</span>
          </Button>
          <DialogClose asChild>
            <Button variant="secondary">
              <span>إلغاء</span>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WarningDialog;
