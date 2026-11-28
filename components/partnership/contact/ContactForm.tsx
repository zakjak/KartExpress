"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Select,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import PartnershipHeader from "./PartnershipHeader";

const formSchema = z.object({
  fullName: z.string().min(1, "Full name cannot be empty"),
  role: z.string().nonempty("Select your role."),
  phone: z.string().nonempty("Phone number cannot be empty"),
  email: z.email().optional(),
});

const roles = [
  { label: "Store owner", value: "store_owner" },
  { label: "Store manager", value: "store_manager" },
  { label: "Business owner", value: "business_owner" },
  { label: "Operations manager", value: "operations_manager" },
  { label: "Branch manager", value: "branch_manager" },
  { label: "Marketing manager", value: "marketing_manager" },
  { label: "Finance manager", value: "finance_manager" },
  { label: "Authorized representative", value: "authorized_representative" },
  { label: "Staff / Employee", value: "staff_employee" },
  { label: "Other", value: "other" },
];

type ContactFormProps = {
  onSendCode: () => Promise<void>;
};

const ContactForm = ({ onSendCode }: ContactFormProps) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      role: "",
      phone: "",
    },
  });

  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    console.log(data);
    try {
      setLoading(true);
      setError("");
      await onSendCode();
    } catch {
      setError("Unable to send verification code. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 col-span-3">
      <PartnershipHeader
        title={"First a way to reach you."}
        description={"Use the details of the person who wil manage this store"}
      />
      <form
        className="flex flex-col gap-10"
        onSubmit={form.handleSubmit(handleSubmit)}
      >
        <FieldGroup className="bg-white p-6 rounded-xl border border-[#DFE6ED] leading-1">
          <div className="leading-6">
            <h1 className="text-lg font-bold">Your contact details</h1>
            <span className="text-[.6rem] text-[#617084]">
              Fields are required unless marked optional
            </span>
          </div>

          <div className="md:flex gap-4">
            <Controller
              name="fullName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    className="text-xs text-[#0F254A]"
                    htmlFor="form-rhf-full-name"
                  >
                    Full name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-full-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. Ama Mensah"
                    className="text-xs placeholder:text-xs h-10"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="role"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    className="text-xs text-[#0F254A]"
                    htmlFor="form-rhf-select-store-owner"
                  >
                    Your role
                  </FieldLabel>
                  <Select
                    {...field}
                    id="form-rhf-select-store-owner"
                    aria-invalid={fieldState.invalid}
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="form-rhf-select-store-owner"
                      aria-invalid={fieldState.invalid}
                      className="min-w-30 flex-1"
                    >
                      <SelectValue placeholder="Store owner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Auto</SelectItem>
                      <SelectSeparator />
                      {roles.map((role) => (
                        <SelectItem key={role.value} value={role.label}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-xs text-[#0F254A]"
                  htmlFor="form-rhf-phone"
                >
                  Mobile number
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-phone"
                  aria-invalid={fieldState.invalid}
                  placeholder="+233 24 000 0000"
                  className="text-xs placeholder:text-xs h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
                <span className="text-[.6rem] text-[#617084]">
                  {"We'll send a code to confirm this number"}
                </span>
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-xs text-[#0F254A] flex items-center justify-start gap-1"
                  htmlFor="orm-rhf-email-address"
                >
                  <span>Email address</span>
                  <div className="w-0.5 h-0.5 bg-[#0F254A] rounded-full" />
                  <span> optional</span>
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-email-address"
                  aria-invalid={fieldState.invalid}
                  placeholder="+you@yourbusiness.com"
                  className="text-xs placeholder:text-xs h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
                <span className="text-[.6rem] text-[#617084]">
                  For application updates and account recovery.
                </span>
              </Field>
            )}
          />
          <span className="text-[.6rem] text-[#617084] py-4">
            By continuing, you acknowledge our Privacy Notice.
          </span>
        </FieldGroup>
        <Separator className="hidden md:block" />
        <div className="md:flex items-center justify-between">
          <span className="text-[.6rem] text-[#617084] hidden md:block">
            Your draft is saved as you go.
          </span>
          <span className="text-[.6rem] text-[#617084] md:hidden block mb-8">
            Your draft is saved as you go.
          </span>
          <Button
            type="submit"
            className="bg-[#0F254A] w-full md:w-45 hover:bg-blue-950 md:text-[.7rem] px-4 py-5 font-bold cursor-pointer"
          >
            Send verification code
          </Button>
          <span className="text-[.8rem] text-[#617084] md:hidden block mt-4 text-center">
            Your draft is saved as you go.
          </span>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
