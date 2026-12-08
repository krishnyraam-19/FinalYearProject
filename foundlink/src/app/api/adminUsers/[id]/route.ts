import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import mongoose from "mongoose";

import { authOptions } from "@/lib/authOptions";
import connectDB from "@/lib/mongodb";
import User from "@/models/user";

export async function PATCH(
  req: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const session = await getServerSession(authOptions);

    // Verify administrator authorization
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized access." },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid user ID." },
        { status: 400 }
      );
    }

    const { status } = await req.json();

    // Validate account status
    if (!["active", "suspended"].includes(status)) {
      return NextResponse.json(
        { message: "Invalid account status." },
        { status: 400 }
      );
    }

    await connectDB();

    // Only users and volunteers can be modified
    const updatedUser = await User.findOneAndUpdate(
      {
        _id: id,
        role: {
          $in: ["user", "volunteer"],
        },
      },
      {
        $set: { status },
      },
      {
        new: true,
        runValidators: true,
      }
    ).select(
      "_id fname lname email phone role status createdAt"
    );

    if (!updatedUser) {
      return NextResponse.json(
        { message: "User not found or cannot be modified." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Account status updated successfully.",
        user: updatedUser,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Account update error:", error);

    return NextResponse.json(
      { message: "Failed to update account status." },
      { status: 500 }
    );
  }
}