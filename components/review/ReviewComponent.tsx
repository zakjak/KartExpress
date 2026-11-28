"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldGroup, Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineShieldCheck } from "react-icons/hi";

const details = [
  {
    id: 1,
    name: "Contact",
    title: "Ama Mensah · Store owner",
    description: "+233 24 ••• ••00 · Phone confirmed",
    href: "/contact",
  },
  {
    id: 2,
    name: "Store",
    title: "The Jollof Table · Restaurant",
    description: "Osu, Accra · Pickup address and map pin added",
    href: "/store",
  },
  {
    id: 3,
    name: "Operations & catalogue",
    title: "Mon–Fri 09:00–20:00 · Sat 09:00–21:00 · Sun 10:00–18:00",
    description: "Preparation: 20–30 minutes · Menu uploaded",
    href: "/operations",
  },
  {
    id: 4,
    name: "Verification & payouts",
    title: "Registered business · Documents ready for review",
    description: "Mobile money · GHS · Account ending ••00",
    href: "/review",
  },
];

const ReviewComponent = () => {
  const router = useRouter();
  return (
    <div>
      <div className="flex flex-col gap-4">
        {details.map((detail) => (
          <div
            key={detail.id}
            className="bg-white px-6 py-4 rounded-2xl border"
          >
            <div className="flex justify-between">
              <div className="">
                <h1 className="text-[#0F254A] font-bold text-sm">
                  {detail.name}
                </h1>
                <div className="flex flex-col text-xs text-[#617084] mt-2">
                  <span>{detail.title}</span>
                  <span>{detail.description}</span>
                </div>
              </div>

              <Button
                variant="ghost"
                className=" hover:bg-transparent hover:text-[##196F79] text-[#196F79] text-xs font-bold"
              >
                <Link href={`/`}>
                  <span className="cursor-pointer">Edit</span>
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-[#EDF5F5] px-6 py-4 rounded-2xl mt-4 flex gap-4">
        <div className="text-[#196F79]">
          <HiOutlineShieldCheck size={25} />
        </div>
        <div className="">
          <h1 className="text-[#0F254A] font-bold text-xs">
            {"You’ll review your rates before activation."}
          </h1>
          <div className="flex flex-col text-[.7rem] text-[#617084]">
            <span>
              Our team will share your merchant agreement, fees and payout
              schedule.
            </span>
            <span>
              Submitting this application does not make your store live.
            </span>
          </div>
        </div>
      </div>

      <FieldGroup className="mt-8">
        <Field orientation="horizontal">
          <Checkbox id="authorized-checkbox" name="authorized-checkbox" />
          <Label
            className="text-[.7rem] font-medium text-[#0F254A]"
            htmlFor="authorized-checkbox"
          >
            I confirm these details are accurate and I’m authorised to represent
            this store.
          </Label>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="privacy-checkbox" name="privacy-checkbox" />
          <Label
            className="text-[.7rem] font-medium text-[#0F254A]"
            htmlFor="privacy-checkbox"
          >
            I agree to the application terms and acknowledge the Privacy Notice.
          </Label>
        </Field>
      </FieldGroup>
      <p className="text-[.6rem] mt-4 ml-4 text-[#196F79] font-bold">
        View application terms View Privacy Notice
      </p>

      <Separator className="mt-8 mb-4" />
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
    </div>
  );
};

export default ReviewComponent;
