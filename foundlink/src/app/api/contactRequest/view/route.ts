import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import ContactRequest from "@/models/contactRequest";
import "@/models/item";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function GET() {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    let filter = {};

    if (session.user.role === "admin") {
      filter = {
        status: { $in: ["PENDING", "APPROVED"] },
      };
    } else if (session.user.role === "volunteer") {
      filter = {
        requestedBy: session.user.id,
        status: { $in: ["PENDING", "APPROVED"] },
      };
    } else if (session.user.role === "user") {
      filter = {
        lostOwner: session.user.id,
      };
    } else {
      return NextResponse.json({ message: "Access denied" }, { status: 403 });
    }

    const requests = await ContactRequest.find(filter)
      .populate("item", "title city status")
      .populate("requestedBy", "fname lname email phone role")
      .populate("lostOwner", "fname lname email phone")
      .sort({ createdAt: -1 });

    requests.forEach((req) => {
  console.log("Request ID:", req._id);
  console.log("Status:", req.status);
  console.log("Requester:", req.requestedBy);
  console.log("------------------------");
});

    return NextResponse.json({
      success: true,
      requests,
    });
  } catch (error: unknown) {
    console.log("CONTACT REQUEST VIEW ERROR:", error);
    const message =
      error instanceof Error ? error.message : "Something went wrong";

    return NextResponse.json({ message }, { status: 500 });
  }
}
