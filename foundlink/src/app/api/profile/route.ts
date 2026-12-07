
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/authOptions";
import connectDB from "@/lib/mongodb";
import User from "@/models/user";

// GET - Retrieve logged-in user's profile
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 }
      );
    }

    await connectDB();

    const user = await User.findById(userId)
      .select("fname lname email phone role")
      .lean();

    if (!user) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(user, { status: 200 });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to retrieve profile." },
      { status: 500 }
    );
  }
}

// PUT - Update logged-in user's profile
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 }
      );
    }

    const body = await req.json();

    const fname = body.fname?.toString().trim();
    const lname = body.lname?.toString().trim();
    const email = body.email?.toString().trim().toLowerCase();
    const phone = body.phone?.toString().trim();

    // Server-side validation
    if (!fname || fname.length < 2) {
      return NextResponse.json(
        { message: "First name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!lname || lname.length < 2) {
      return NextResponse.json(
        { message: "Last name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!phone || !/^0[0-9]{9}$/.test(phone)) {
      return NextResponse.json(
        {
          message:
            "Phone number must start with 0 and contain exactly 10 digits.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Check whether another user uses the email
    const existingEmail = await User.findOne({
      email,
      _id: { $ne: userId },
    });

    if (existingEmail) {
      return NextResponse.json(
        { message: "Email address is already registered." },
        { status: 409 }
      );
    }

    // Check whether another user uses the phone number
    const existingPhone = await User.findOne({
      phone,
      _id: { $ne: userId },
    });

    if (existingPhone) {
      return NextResponse.json(
        { message: "Phone number is already registered." },
        { status: 409 }
      );
    }

    // Update only permitted fields
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          fname,
          lname,
          email,
          phone,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("fname lname email phone role");

    if (!updatedUser) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      updatedUser,
      { status: 200 }
    );

  } catch (error: any) {
    console.error(error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Email or phone number is already registered." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Failed to update profile." },
      { status: 500 }
    );
  }
}
