"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import * as z from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";

const banks = [
  {
    id: 1,
    title: "",
  },
];

const formSchema = z.object({
  bank: z.string(),
  accountNumber: z.string(),
  name: z.string(),
  branch: z.string(),
});

const PayoutComponent = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bank: "",
      accountNumber: "",
      name: "",
      branch: "",
    },
  });
  return (
    <div className="bg-white border rounded-2xl p-4">
      <div className="flex justify-between">
        <h1 className="font-bold text-[#0F254A]">Bank account payout</h1>
        <span className="text-[.6rem] bg-[#EDF5F3] text-[#196F79] flex items-center font-bold px-2 rounded-2xl">
          STEP 4 VARIANT
        </span>
      </div>
      <form>
        <Controller
          name="bank"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Bank</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="form-rhf-select-bank"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {banks.map((bank) => (
                    <SelectItem key={bank.id} value={bank.title}>
                      {bank.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        />
        <div className="flex gap-4 mt-4">
          <Controller
            name="accountNumber"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-rhf-account-number">
                  Account number
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-account-number"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter account number"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-rhf-account-holder-name">
                  Account holder name
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-account-number"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter registered name"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        <Controller
          name="bank"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mt-4">
              <FieldLabel>Branch · optional</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="form-rhf-select-bank"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {banks.map((bank) => (
                    <SelectItem key={bank.id} value={bank.title}>
                      {bank.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        />
        <p className="text-[.6rem] mt-4 font-bold text-[#196F79]">
          GHS payouts · Verify the beneficiary before activation.
        </p>
        <span className="text-[.6rem] text-[#617084]">
          Show these fields when the merchant selects Bank account.
        </span>
      </form>
    </div>
  );
};

export default PayoutComponent;
