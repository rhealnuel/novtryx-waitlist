// app/api/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

type Body = {
  name?: string;
  email?: string;
  selectedCourse?: string;
};

function validateEmail(email?: string) {
  if (!email) return false;
  // simple regex; for stricter validation use a library
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Body;

    const errors: Record<string, string> = {};

    if (!body.name || !body.name.trim()) {
      errors.name = "Name is required";
    }
    if (!validateEmail(body.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!body.selectedCourse) {
      errors.selectedCourse = "Please pick a course";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 422 });
    }

    await dbConnect();

    // optional: prevent duplicate emails for the same course (customize as needed)
    const existing = await User.findOne({ email: body.email, course: body.selectedCourse });
    if (existing) {
      return NextResponse.json(
        { ok: false, message: "You are on the Waitlist" },
        { status: 409 }
      );
    }

    const user = new User({
      name: body.name!.trim(),
      email: body.email!.trim().toLowerCase(),
      course: body.selectedCourse,
    });

    await user.save();

    return NextResponse.json({ ok: true, user: { id: user._id, name: user.name, email: user.email, course: user.course } }, { status: 201 });
  } catch (err: any) {
    console.error("API /api/register error:", err);
    return NextResponse.json({ ok: false, message: "Internal server error" }, { status: 500 });
  }
}
