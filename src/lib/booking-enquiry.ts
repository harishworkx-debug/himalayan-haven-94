import { z } from "zod";

export type BookingEnquiry = {
  guestName: string;
  phoneNumber: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomPreference: string;
  message: string;
};

const isoDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
};

const parseToNullableNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export const bookingEnquirySchema = z
  .object({
    guestName: z
      .string()
      .trim()
      .min(2, "Please enter the guest's name.")
      .max(80, "Please keep the name under 80 characters."),
    phoneNumber: z
      .string()
      .trim()
      .min(7, "Please enter a contact phone number.")
      .max(20, "Please keep the phone number under 20 characters.")
      .refine(
        (value) => /^[+()\-.\s0-9]+$/.test(value),
        "Please use digits, spaces, and characters like + ( ) - only.",
      ),
    checkIn: z
      .string()
      .min(1, "Please choose a check-in date.")
      .refine(
        (value) => {
          const date = isoDate(value);
          if (!date) return false;
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return date >= today;
        },
        "Check-in date must be today or later.",
      ),
    checkOut: z
      .string()
      .min(1, "Please choose a check-out date.")
      .refine((value) => isoDate(value) !== null, "Please choose a valid check-out date."),
    adults: z
      .number({ message: "Please enter the number of adults." })
      .int("Please enter a whole number of adults.")
      .min(1, "At least one adult is required.")
      .max(20, "Please contact the property for groups over 20."),
    children: z
      .number()
      .int("Please enter a whole number of children.")
      .min(0, "Children cannot be negative.")
      .max(20, "Please contact the property for groups over 20."),
    roomPreference: z.string().max(80).default("No preference"),
    message: z.string().max(1000, "Please keep the message under 1000 characters.").default(""),
  })
  .refine(
    (data) => {
      const checkIn = isoDate(data.checkIn);
      const checkOut = isoDate(data.checkOut);
      if (!checkIn || !checkOut) return true;
      return checkOut > checkIn;
    },
    {
      message: "Check-out must be after check-in.",
      path: ["checkOut"],
    },
  );

const formatDateLabel = (value: string) => {
  const date = isoDate(value);
  if (!date) return value;
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const buildWhatsAppBookingUrl = (enquiry: BookingEnquiry) => {
  const lines = [
    "Hello Gaurs Home Stay,",
    "",
    "I would like to enquire about a stay:",
    "",
    `Guest name: ${enquiry.guestName}`,
    `Phone number: ${enquiry.phoneNumber}`,
    `Check-in: ${formatDateLabel(enquiry.checkIn)}`,
    `Check-out: ${formatDateLabel(enquiry.checkOut)}`,
    `Adults: ${enquiry.adults}`,
    `Children: ${enquiry.children}`,
    `Room preference: ${enquiry.roomPreference}`,
  ];

  if (enquiry.message.trim()) {
    lines.push(`Message: ${enquiry.message.trim()}`);
  }

  lines.push("", "Could you please confirm availability? Thank you!");

  return `https://wa.me/919456012937?text=${encodeURIComponent(lines.join("\n"))}`;
};

export { parseToNullableNumber };
