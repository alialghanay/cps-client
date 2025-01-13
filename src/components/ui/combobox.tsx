"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface ComboBoxProps {
  data?: { label: string; value: string }[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  name: string;
  disabled?: boolean;
  disabledText?: string;
}

const ComboBox = ({
  data,
  value,
  onChange,
  placeholder,
  name,
  disabled,
  disabledText,
}: ComboBoxProps) => {
  const [open, setOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");

  // Filter items based on label
  const filteredData = data?.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
          disabled={disabled}
        >
          <span className="block truncate">
            {disabled
              ? `${disabledText}`
              : value && data
              ? data.find((item) => item.value === value)?.label
              : "اختر " + name}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput
            placeholder={placeholder}
            onValueChange={(term) => setSearchTerm(term)}
            disabled={disabled}
          />
          <CommandList>
            <CommandEmpty>لم يتم العثور علي نتائج.</CommandEmpty>
            <CommandGroup>
              {filteredData?.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.label} // Use label for searching
                  onSelect={() => {
                    onChange && onChange(item.value); // Pass value on selection
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === item.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default ComboBox;
