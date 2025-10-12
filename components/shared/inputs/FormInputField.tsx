/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control, Path, FieldValues } from "react-hook-form";

interface FormInputFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: string;
  rtl?: boolean;
}

export function FormInputField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  rtl = true,
}: FormInputFieldProps<T>) {
  return (
    <FormField
      control={control as Control<any>} // 👈 Relax TypeScript here
      name={name as Path<any>} // 👈 Also relax here
      render={({ field }) => (
        <FormItem
          className={`flex flex-col ${rtl ? "text-right" : "text-left"} flex-1`}
        >
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              type={type}
              placeholder={placeholder}
              className={`${rtl ? "text-right" : "text-left"}`}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
