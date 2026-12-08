import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/authOptions";
import connectDB from "@/lib/mongodb";
import User from "@/models/user";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    // Verify administrator authorization
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized access." },
        { status: 403 }
      );
    }

    await connectDB();

    // Retrieve users and volunteers only
    const users = await User.find({
      role: {
        $in: ["user", "volunteer"],
      },
    })
      .select(
        "_id fname lname email phone role status createdAt"
      )
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(users, {
      status: 200,
    });

  } catch (error) {
    console.error("Fetch users error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve users." },
      { status: 500 }
    );
  }
}