"use client";

import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  number: z.string(),
});

const LostProgress = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      number: "",
    },
  });
  return (
    <div className="bg-white border p-4 rounded-2xl mt-4">
      <h1 className="font-bold text-[.9rem] text-[#0F254A]">
        Helpful errors. No lost progress.
      </h1>
      <Controller
        name="number"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="form-rhf-number">Mobile number</FieldLabel>
            <Input
              {...field}
              id="form-rhf-number"
              aria-invalid={fieldState.invalid}
              placeholder="Enter account number"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <p className="text-[.6rem] mt-2 text-[#B42318]">
        Enter a valid mobile number, including the country code.
      </p>
      <div className="mt-4 bg-[#FFF4ED] px-4 py-4 rounded-2xl">
        <h3 className="text-xs font-bold">That code has expired.</h3>
        <span className="text-[.6rem]">
          Request a new code. Your application details are still here.
        </span>
      </div>
      <div className="mt-4 bg-[#F8FAFC] px-4 py-4 rounded-2xl">
        <h3 className="text-xs font-bold">Your file is too large.</h3>
        <span className="text-[.6rem]">
          Upload a PDF, JPG or PNG smaller than 5 MB. Try again.
        </span>
      </div>
      <div className="flex flex-col text-[.6rem] text-[#617084] mt-6">
        <span>
          Show errors beside the field, move focus to the first issue,
        </span>
        <span>and keep all other entries.</span>
      </div>
    </div>
  );
};

export default LostProgress;
