"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldContent,
  FieldTitle,
} from "../ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { FiUpload } from "react-icons/fi";
import { useRef } from "react";
import { Separator } from "../ui/separator";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { CiMobile1 } from "react-icons/ci";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  businessType: z.string().nonempty("You must select a business type"),
  businessName: z.string().nonempty("You must enter your busniess name here"),
  registrationNumber: z
    .string()
    .nonempty("Enter your business registration number"),
  taxIdentification: z.string(),
  registrationDocument: z.array(
    z.instanceof(File).refine((file) => file.size <= 5 * 1024 * 1024),
    "Each image must be less than 10MB",
  ),
  repId: z.array(
    z.instanceof(File).refine((file) => file.size <= 5 * 1024 * 1024),
    "Each image must be less than 10MB",
  ),
  mobileMoney: z.string(),
  mobileNumber: z.string(),
  holderName: z.string(),
});

const businesses = [
  {
    id: 1,
    type: "Registered business",
  },
  {
    id: 2,
    type: "LLC",
  },
];

const mobileMoney = [
  {
    id: 1,
    type: "MTN",
  },
  {
    id: 2,
    type: "Airtel",
  },
];

const PayoutsForm = () => {
  const router = useRouter();
  const fileInputRegistrationRef = useRef<HTMLInputElement>(null);
  const fileInputRepIdRef = useRef<HTMLInputElement>(null);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessType: "",
      businessName: "",
      registrationNumber: "",
      taxIdentification: "",
      registrationDocument: [],
      repId: [],
      mobileMoney: "",
      mobileNumber: "",
      holderName: "",
    },
  });

  const handleFileRegistrationChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);

    if (files.length) {
      const exisitingFiles = form.getValues("registrationDocument");
      const updatedFiles = [...exisitingFiles, ...files];
      form.setValue("registrationDocument", updatedFiles, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }

    e.target.value = "";
  };

  const handleFileRepIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (files.length) {
      const exisitingFiles = form.getValues("registrationDocument");
      const updatedFiles = [...exisitingFiles, ...files];
      form.setValue("registrationDocument", updatedFiles, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }

    e.target.value = "";
  };

  return (
    <form>
      <div className="bg-white border rounded-2xl p-4">
        <h1 className="text-[#0F254A] font-bold text-lg">
          Business verification
        </h1>

        <div className="flex gap-4 mt-4">
          <Controller
            name="businessType"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel className="text-[#0F254A] text-xs">
                  Business type
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="form-rhf-select-business-type"
                    aria-invalid={fieldState.invalid}
                    className="py-5"
                  >
                    <SelectValue
                      placeholder="Select"
                      className="text-[#0F254A] text-xs"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {businesses.map((business) => (
                      <SelectItem key={business.id} value={business.type}>
                        {business.type}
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
          <Controller
            name="businessName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel className="text-[#0F254A] text-xs">
                  Legal business name
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-business-name"
                  placeholder="e.g. The Jollof Table Ltd"
                  className=" placeholder:text-[.8rem] text-[#617084] h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <div className="flex  gap-4 mt-4">
          <Controller
            name="taxIdentification"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel className="text-[#0F254A] text-xs">
                  Registration number
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-tax-identification"
                  placeholder="Enter registration number"
                  className=" placeholder:text-[.8rem] text-[#617084] h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="taxIdentification"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel className="text-[#0F254A] text-xs">
                  Tax identification · if applicable
                </FieldLabel>
                <Input
                  {...field}
                  id="form-rhf-tax-identification"
                  placeholder="Enter tax identification number"
                  className=" placeholder:text-[.8rem] text-[#617084] h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <div className="mt-4">
          <h1 className="text-[#0F254A] font-bold text-sm">
            Documents for your business
          </h1>
          <span className="text-[.6rem] text-[#617084]">
            Requirements depend on business type and category. We’ll confirm
            what applies.
          </span>

          <div className="lg:flex gap-4">
            <div
              onClick={() => fileInputRegistrationRef.current?.click()}
              className="flex items-center gap-3 my-4 bg-[#F8FAFC] rounded-xl border border-[#DFE6ED] p-4"
            >
              <FiUpload size={20} className="text-[#196F79]" />
              <div className="">
                <h1 className="text-[#196F79] font-bold text-sm">
                  Business registration document
                </h1>
                <span className="text-xs text-[#617084]">
                  PDF, JPG, PNG or CSV · Up to 5 MB per file
                </span>
              </div>
              <Input
                ref={fileInputRegistrationRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileRegistrationChange}
              />
            </div>
            <div
              onClick={() => fileInputRepIdRef.current?.click()}
              className="flex items-center gap-3 my-4 bg-[#F8FAFC] rounded-xl border border-[#DFE6ED] p-4"
            >
              <FiUpload size={20} className="text-[#196F79]" />
              <div className="">
                <h1 className="text-[#196F79] font-bold text-sm">
                  Business registration document
                </h1>
                <span className="text-xs text-[#617084]">
                  PDF, JPG, PNG or CSV · Up to 5 MB per file
                </span>
              </div>
              <Input
                ref={fileInputRepIdRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileRepIdChange}
              />
            </div>
          </div>
          <span className="text-[.7rem] font-bold text-[#196F79]">
            Category-specific permit or licence · if requested Add document
          </span>
          <Separator className="my-4" />
          <div className="">
            <h1 className="text-[#0F254A] font-bold text-sm">
              Where should your payouts go?
            </h1>
            <div className="mt-4">
              <RadioGroup
                defaultValue="mobile-money"
                className="flex justify-between data-[state=checked]:text-[#196F79]
    focus-visible:ring-[#196F79]"
              >
                <FieldLabel
                  htmlFor="mobile-money"
                  className="w-full px-1 rounded-xl border-2 has-data-checked:bg-[#F1F8F7] has-data-checked:border-[#196F79]"
                >
                  <FieldContent className="py-4 cursor-pointer">
                    <div className="flex gap-2">
                      <RadioGroupItem
                        className="has-data-checked:bg-[#196F79]!"
                        value="mobile-money"
                        id="mobile-money"
                      />
                      <FieldTitle className="text-[#196F79]">
                        <CiMobile1 size="25" />
                        Mobile money
                      </FieldTitle>
                    </div>
                  </FieldContent>
                </FieldLabel>
                <FieldLabel
                  htmlFor="bank-account"
                  className="w-full px-1 rounded-xl border-2 has-data-checked:bg-[#F1F8F7] has-data-checked:border-[#196F79]"
                >
                  <FieldContent className="py-4 cursor-pointer">
                    <div className="flex gap-2">
                      <RadioGroupItem
                        className="has-data-checked:bg-[#196F79]!"
                        value="bank-account"
                        id="bank-account"
                      />
                      <FieldTitle className="text-[#196F79]">
                        <CiMobile1 size="25" />
                        Bank account
                      </FieldTitle>
                    </div>
                  </FieldContent>
                </FieldLabel>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-3 mt-4 gap-2">
              <Controller
                name="mobileMoney"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="text-[#0F254A] text-[.6rem] font-medium">
                      Network
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-select-mobile-money"
                        aria-invalid={fieldState.invalid}
                        className="py-5"
                      >
                        <SelectValue
                          placeholder="Select"
                          className="text-[#0F254A] text-xs"
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {mobileMoney.map((network) => (
                          <SelectItem key={network.id} value={network.type}>
                            {network.type}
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
              <Controller
                name="mobileNumber"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="text-[#0F254A] text-[.6rem] font-medium">
                      Mobile money number
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-tax-identification"
                      placeholder="+233 24 000 0000"
                      className=" placeholder:text-[.8rem] text-[#617084] h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="holderName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel className="text-[#0F254A] text-[.6rem] font-medium">
                      Account holder name
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-holder-name"
                      placeholder="Enter registered account name"
                      className=" placeholder:text-[.8rem] text-[#617084] h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
            <h3 className="text-xs font-bold text-[#196F79] py-4">
              Payout currenct: GHS
            </h3>
            <div className="bg-[#F8FAFC] p-4 rounded-2xl flex items-center gap-4">
              <div className="text-[#196F79]">
                <HiOutlineShieldCheck size={25} />
              </div>
              <div className="">
                <h1 className="text-[#0F254A] font-bold text-[.6rem]">
                  We’ll verify the account before your store goes live.
                </h1>
                <span className="text-[.6rem] text-[#617084]">
                  The account holder should match the business or an authorised
                  owner.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="text-[.6rem] text-[#617084] my-6">
        Don’t have the documents with you? Save your draft and return later.
      </p>
      <Separator className="mb-4" />
      <div className="flex justify-between">
        <div className="flex items-center gap-4">
          <Button
            className="bg-white text-[#0F254A] cursor-pointer p-5 border border-[#DFE6ED] hover:bg-zinc-50"
            type="button"
            onClick={() => router.back()}
          >
            Back
          </Button>
          <span className="text-[.6rem] text-[#617084] hidden lg:block">
            Your draft is saved as you go.
          </span>
        </div>
        <Button
          type="submit"
          className="bg-[#0F254A] cursor-pointer hover:bg-blue-950 font-bold px-8 py-4 text-xs"
        >
          Save & continue
        </Button>
      </div>
    </form>
  );
};

export default PayoutsForm;
