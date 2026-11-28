"use client";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldContent,
  FieldTitle,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "../ui/input";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Separator } from "../ui/separator";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { FiDatabase, FiUpload } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { FaRegFileImage, FaRegFilePdf } from "react-icons/fa6";
import { BsFiletypeCsv } from "react-icons/bs";
import { IoIosClose } from "react-icons/io";

const tasks = [
  {
    id: "push",
    label: "Monday-Friday",
  },
  {
    id: "saturday",
    label: "Saturday",
  },
  {
    id: "sunday",
    label: "Sunday",
  },
];

const preparationTimes = [
  {
    id: 1,
    value: "20-30 minutes",
  },
  {
    id: 2,
    value: "30-1 hour",
  },
];

const formSchema = z.object({
  responses: z.boolean(),
  tasks: z
    .array(z.string())
    .min(1, "Please select at least one notification type.")
    .refine(
      (value) => value.every((task) => tasks.some((t) => t.id === task)),
      {
        message: "Invalid notification type selected.",
      },
    ),
  startTime: z.string(),
  endTime: z.string(),
  preparationTime: z
    .string()
    .min(1, "Please select the time it takes to prepare your meals"),
  instructions: z.string(),
  catalogueFiles: z.array(
    z.instanceof(File).refine((file) => file.size <= 10 * 1024 * 1024),
    "Each image must be less than 10MB",
  ),
});

const OperationForm = () => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      responses: true,
      tasks: [],
      startTime: "09:00",
      endTime: "09:00",
      preparationTime: "",
      instructions: "",
      catalogueFiles: [],
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (files.length) {
      const exisitingFiles = form.getValues("catalogueFiles");
      const updatedFiles = [...exisitingFiles, ...files];
      form.setValue("catalogueFiles", updatedFiles, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }

    e.target.value = "";
  };

  return (
    <form>
      <div className="bg-white border rounded-2xl p-4">
        <div className="flex justify-between">
          <h1 className="text-[#0F254A] font-bold text-lg">Opening hours</h1>
          <div className="flex items-center text-xs font-bold gap-1 text-[#196F79] bg-[#EDF5F3] py-2 px-5 rounded-2xl">
            <span>GMT</span>
            <div className="w-0.5 h-0.5 bg-[#196F79]" />
            <span>Ghana</span>
          </div>
        </div>
        <span className="text-xs text-[#617084]">
          Set regular hours. You can pause orders or add holiday hours later.
        </span>
        <div className="flex flex-col gap-4 items-center">
          {tasks.map((task) => (
            <FieldGroup
              key={task.id}
              className="grid lg:grid-cols-10 grid-cols-10 mt-4"
            >
              <Controller
                name="tasks"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    orientation="horizontal"
                    className="lg:col-span-3 col-span-10"
                  >
                    <Checkbox
                      id={`form-rhf-checkbox-${task.id}`}
                      name={field.name}
                      aria-invalid={fieldState.invalid}
                      className="data-checked:bg-[#196F79]"
                      checked={field.value.includes(task.id)}
                      onCheckedChange={(checked) => {
                        const newValue = checked
                          ? [...field.value, task.id]
                          : field.value.filter((value) => value !== task.id);
                        field.onChange(newValue);
                      }}
                    />
                    <FieldLabel htmlFor={`form-rhf-checkbox-${task.id}`}>
                      {task.label}
                      <span className="lg:hidden block">:</span>
                    </FieldLabel>
                  </Field>
                )}
              />
              <Controller
                name="startTime"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="lg:col-span-2 col-span-3">
                    <Input
                      {...field}
                      id="time-from"
                      type="time"
                      className="text-[#0F254A] h-10"
                      step="1"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <span className="col-span-1">to</span>
              <Controller
                name="endTime"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="lg:col-span-2 col-span-3">
                    <Input
                      {...field}
                      id="time-to"
                      type="time"
                      step="1"
                      aria-invalid={fieldState.invalid}
                      className="text-[#0F254A] h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Button
                className="col-span-2 hover:bg-transparent"
                variant="ghost"
              >
                <span className="cursor-pointer text-[#196F79] font-bold text-xs">
                  Add a break
                </span>
              </Button>
            </FieldGroup>
          ))}
        </div>

        <h3 className="text-xs font-bold text-[#196F79] my-6">
          Edit days individually
        </h3>
        <FieldGroup className="grid grid-cols-2">
          <div className="">
            <Controller
              name="preparationTime"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="text-[#0F254A]">
                    Typical preparation time
                  </FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="form-rhf-select-preparation-time"
                      aria-invalid={fieldState.invalid}
                      className="py-5"
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto</SelectItem>
                      {preparationTimes.map((time) => (
                        <SelectItem key={time.id} value={time.value}>
                          {time.value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
          </div>
          <div className="">
            <Controller
              name="instructions"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="col-span-2">
                  <FieldLabel className="text-[#0F254A]">
                    Pickup instructions · optional
                  </FieldLabel>
                  <Input
                    {...field}
                    id="time-to"
                    aria-invalid={fieldState.invalid}
                    className="text-[#0F254A] h-10 placeholder:text-[#617084]"
                    placeholder="e.g. Use the side entrance"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </FieldGroup>

        <Separator className="my-8" />

        <div className="">
          <h1 className="text-[#0F254A] font-bold text-xl">
            How would you like to add your items?
          </h1>
          <RadioGroup
            defaultValue="menu"
            className="md:grid md:grid-cols-3   data-[state=checked]:text-[#196F79]
    focus-visible:ring-[#196F79]"
          >
            <FieldLabel
              htmlFor="upload-items"
              className="w-full px-4 rounded-xl border-2 has-data-checked:bg-[#F1F8F7] has-data-checked:border-[#196F79]"
            >
              <FieldContent className="p-4">
                <div className="flex gap-2">
                  <RadioGroupItem
                    className="has-data-checked:bg-[#196F79]!"
                    value="menu"
                    id="upload-items"
                  />
                  <FieldTitle>Upload a menu / catalogue</FieldTitle>
                </div>

                <FieldDescription className="pt-2">
                  PDF, photos or a spreadsheet
                </FieldDescription>
              </FieldContent>
            </FieldLabel>
            <FieldLabel
              htmlFor="manual"
              className="w-full px-4 rounded-xl border-2 has-data-checked:bg-[#F1F8F7] has-data-checked:border-[#196F79]"
            >
              <FieldContent className="p-4">
                <div className="flex gap-2">
                  <RadioGroupItem
                    className="has-data-checked:bg-[#196F79]!"
                    value="manual"
                    id="manual"
                  />
                  <FieldTitle>Add items manually</FieldTitle>
                </div>

                <FieldDescription>Start with your bestsellers</FieldDescription>
              </FieldContent>
            </FieldLabel>
            <FieldLabel
              htmlFor="later"
              className="w-full px-4 rounded-xl border-2 has-data-checked:bg-[#F1F8F7] has-data-checked:border-[#196F79]"
            >
              <FieldContent className="p-4">
                <div className="flex gap-2">
                  <RadioGroupItem
                    value="later"
                    id="later"
                    className="has-data-checked:bg-[#196F79]!"
                  />
                  <FieldTitle>I’ll do this later</FieldTitle>
                </div>

                <FieldDescription>Required before you go live</FieldDescription>
              </FieldContent>
            </FieldLabel>
          </RadioGroup>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-3 my-4 bg-[#F8FAFC] rounded-xl border border-[#DFE6ED] p-4"
          >
            <FiUpload size={20} className="text-[#196F79]" />
            <div className="">
              <h1 className="text-[#196F79] font-bold text-sm">
                Choose your menu or catalogue
              </h1>
              <span className="text-xs text-[#617084]">
                PDF, JPG, PNG or CSV · Up to 10 MB per file
              </span>
            </div>
            <Input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <div className="flex flex-col gap-2">
            {form.watch("catalogueFiles").map((file, index) => {
              return (
                <div
                  className="flex items-center justify-between"
                  key={`${file.name}-${index}`}
                >
                  <div className="flex items-center gap-2">
                    {file.type.includes("image") ? (
                      <div className="p-4 bg-blue-100 rounded-xl">
                        <FaRegFileImage className="text-blue-600" size={30} />
                      </div>
                    ) : file.type.includes("pdf") ? (
                      <div className="p-4 bg-blue-100 rounded-xl">
                        <FaRegFilePdf className="text-blue-600" size={30} />
                      </div>
                    ) : (
                      <BsFiletypeCsv />
                    )}
                    <div className="">
                      <p className="line-clamp-1 font-bold">{file.name}</p>
                      <div className="flex text-lg font-bold items-center gap-2 text-zinc-500">
                        <FiDatabase />
                        <p className="">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-200 h-10 w-10 flex items-center justify-center rounded-full text-red-500">
                    <IoIosClose size={35} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <p className="text-xs text-[#617084]">
              Include item names, descriptions, prices in GHS and availability.
            </p>
            <p className="text-xs text-[#617084]">
              Food stores can add sizes, extras, ingredients and allergen
              information.
            </p>
          </div>

          <div className="text-sm font-bold mt-5 mb-4 text-[#196F79] cursor-pointer">
            <span>Store logo & cover photo · optional Add images</span>
          </div>
        </div>
      </div>
      <Separator className="mt-12 mb-6" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Button
            onClick={() => router.back()}
            type="button"
            className="bg-white text-[#0F254A] font-bold px-8 py-6 border border-[#DFE6ED] rounded-xl hover:bg-transparent cursor-pointer"
          >
            Back
          </Button>
          <span className="text-xs text-[#617084]">
            Your draft is saved as you go.
          </span>
        </div>
        <Button
          type="submit"
          className="bg-[#0F254A] hover:bg-blue-950 text-white font-bold px-8 py-6 border border-[#DFE6ED] rounded-xl cursor-pointer"
        >
          Save & continue
        </Button>
      </div>
    </form>
  );
};

export default OperationForm;
