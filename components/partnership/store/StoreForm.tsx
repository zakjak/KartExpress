"use client";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  name: z.string().min(1, "Store name cannot be empty"),
  category: z.string().nonempty(),
  locations: z.string().nonempty(),
  phone: z.string().nonempty(),
  country: z.string().nonempty(),
  city: z.string().nonempty(),
  area: z.string().nonempty(),
  address: z.string().nonempty(),
  gps: z.string().optional(),
  landmark: z.string().optional(),
});

const categories = [
  { id: 1, label: "restaurant" },
  { id: 2, label: "grocery" },
];

const locations = [
  { id: 1, label: "One location" },
  { id: 2, label: "Two locations" },
];

const countries = [
  { id: 1, label: "Ghana" },
  { id: 2, label: "Togo" },
];

const cities = [
  { id: 1, label: "Accra" },
  { id: 2, label: "Tamale" },
];

const StoreForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: "",
      locations: "",
      phone: "",
      country: "",
      city: "",
      area: "",
      address: "",
      gps: "",
      landmark: "",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    console.log(data);
  }

  return (
    <div className=" ">
      <h1 className="font-bold text-[#0F254A]">Store identity</h1>
      <form
        className="flex flex-col gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="bg-white p-6 rounded-lg border border-[#DFE6ED]">
          <FieldGroup>
            <div className="lg:grid grid-cols-3 md:gap-4 mt-4 flex flex-col gap-4">
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    ata-invalid={fieldState.invalid}
                    className="col-span-2 "
                  >
                    <FieldLabel
                      htmlFor="form-rhf-name"
                      className="text-xs text-[#0F254A]"
                    >
                      Store name
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-name"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. The Jollof Table"
                      autoComplete="off"
                      className="h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="category"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="form-rhf-category"
                      className="text-xs text-[#0F254A]"
                    >
                      Store category
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-category"
                        aria-invalid={fieldState.invalid}
                        className="min-w-30"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Auto</SelectItem>

                        <Separator />
                        {categories.map((category) => (
                          <SelectItem
                            className="h-10"
                            key={category.id}
                            value={category.label}
                          >
                            {category.label}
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
            <div className="lg:grid grid-cols-3 md:gap-4 mt-4 flex flex-col gap-4">
              <Controller
                name="locations"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="form-rhf-category"
                      className="text-xs text-[#0F254A]"
                    >
                      Number of locations
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-category"
                        aria-invalid={fieldState.invalid}
                        className="min-w-30"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Auto</SelectItem>

                        <Separator />
                        {locations.map((category) => (
                          <SelectItem
                            className="h-10"
                            key={category.id}
                            value={category.label}
                          >
                            {category.label}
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
              <div className="col-span-2">
                <Controller
                  name="phone"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field ata-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-phone"
                        className="text-xs text-[#0F254A]"
                      >
                        Store phone number
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-phone"
                        aria-invalid={fieldState.invalid}
                        placeholder="e.g. The Jollof Table"
                        autoComplete="off"
                        className="h-10"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <span className="text-xs text-[#617084]">
                  For order and pickup coordination.
                </span>
              </div>
            </div>
            <Separator />

            <h1 className="text-[#0F254A] font-bold text-lg">
              Pickup location
            </h1>
            <div className="lg:flex lg:gap-2 flex flex-col gap-4">
              <Controller
                name="country"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="form-rhf-country"
                      className="text-xs text-[#0F254A]"
                    >
                      Country
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-country"
                        aria-invalid={fieldState.invalid}
                        className="min-w-30"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Auto</SelectItem>

                        <Separator />
                        {countries.map((country) => (
                          <SelectItem
                            className="h-10"
                            key={country.id}
                            value={country.label}
                          >
                            {country.label}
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
                name="city"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="form-rhf-city"
                      className="text-xs text-[#0F254A]"
                    >
                      City / town
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-city"
                        aria-invalid={fieldState.invalid}
                        className="min-w-30"
                      >
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Auto</SelectItem>

                        <Separator />
                        {cities.map((city) => (
                          <SelectItem
                            className="h-10"
                            key={city.id}
                            value={city.label}
                          >
                            {city.label}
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
                name="area"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field ata-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="form-rhf-area"
                      className="text-xs text-[#0F254A]"
                    >
                      Area / neighbourhood
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-area"
                      aria-invalid={fieldState.invalid}
                      placeholder="Osu"
                      autoComplete="off"
                      className="h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
            <div className="lg:grid lg:gap-2 md:grid-cols-3 flex flex-col gap-4">
              <Controller
                name="address"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    ata-invalid={fieldState.invalid}
                    className="col-span-2"
                  >
                    <FieldLabel
                      htmlFor="form-rhf-address"
                      className="text-xs text-[#0F254A]"
                    >
                      Strret address
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-address"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. 12 Oxford Street"
                      autoComplete="off"
                      className="h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="gps"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field ata-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="form-rhf-area"
                      className="text-xs text-[#0F254A] flex items-center"
                    >
                      <span>GhanaPost GPS</span>
                      <div className="w-0.5 h-0.5 bg-[#0F254A] rounded-full" />
                      <span>optional</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-area"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. GA-123-4567"
                      autoComplete="off"
                      className="h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
            <div className="lg:grid lg:grid-cols-3">
              <Controller
                name="landmark"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    ata-invalid={fieldState.invalid}
                    className="col-span-2"
                  >
                    <FieldLabel
                      htmlFor="form-rhf-landmark"
                      className="text-xs text-[#0F254A] flex items-center"
                    >
                      <span>GhanaPost GPS</span>
                      <div className="w-0.5 h-0.5 bg-[#0F254A] rounded-full" />
                      <span>optional</span>
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-landmark"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Opposite the community center"
                      autoComplete="off"
                      className="h-10"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <div className="mt-4 lg:mt-0">Pin</div>
            </div>
            <div className="flex flex-col gap-4 mt-8">
              <h2>Help riders get to the right entrance.</h2>
              <div className="text-xs text-[#617084] flex flex-col">
                <span>
                  A street address and confirmed map pin are required.
                </span>
                <span>A GPS code or landmark makes pickup easier.</span>
              </div>
            </div>
          </FieldGroup>
        </div>
        <Separator />
        <div className="flex justify-between">
          <div className="flex items-center gap-6">
            <Button
              type="button"
              className="bg-white text-[#0F254A] font-bold border border-[#DFE6ED] px-8 py-6 cursor-pointer hover:bg-zinc-50"
              onClick={() => router.back()}
            >
              Back
            </Button>
            <span className="text-xs text-[#617084] hidden lg:block">
              Your draft is saved as you go.
            </span>
          </div>

          <Button
            type="submit"
            className="px-8 py-6 bg-[#0F254A] cursor-pointer hover:bg-blue-950"
          >
            Save & continue
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StoreForm;
