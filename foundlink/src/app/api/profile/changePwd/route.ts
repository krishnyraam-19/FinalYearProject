
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";

import { authOptions } from "@/lib/authOptions";
import connectDB from "@/lib/mongodb";
import User from "@/models/user";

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

    const { currentPassword, newPassword } =
      await req.json();

    if (
      typeof currentPassword !== "string" ||
      !currentPassword
    ) {
      return NextResponse.json(
        { message: "Current password is required." },
        { status: 400 }
      );
    }

    if (
      typeof newPassword !== "string" ||
      newPassword.length < 6
    ) {
      return NextResponse.json(
        {
          message:
            "New password must be at least 6 characters.",
        },
        { status: 400 }
      );
    }

    if (Buffer.byteLength(newPassword, "utf8") > 72) {
      return NextResponse.json(
        { message: "New password is too long." },
        { status: 400 }
      );
    }

    if (currentPassword === newPassword) {
      return NextResponse.json(
        {
          message:
            "New password must be different from the current password.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Retrieve user including hashed password
    const user = await User.findById(userId)
      .select("+password");

    if (!user) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    // Compare entered password with stored hashed password
    const isPasswordCorrect = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isPasswordCorrect) {
      return NextResponse.json(
        { message: "Current password is incorrect." },
        { status: 400 }
      );
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(
      newPassword,
      12
    );

    // Update the password in MongoDB
    await User.updateOne(
      {
        _id: userId,
        password: user.password,
      },
      {
        $set: {
          password: hashedPassword,
        },
      }
    ).then((result) => {
      if (result.modifiedCount !== 1) {
        throw new Error("Password update conflict.");
      }
    });

    return NextResponse.json(
      { message: "Password changed successfully." },
      { status: 200 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to change password." },
      { status: 500 }
    );
  }
}
