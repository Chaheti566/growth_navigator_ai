import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Business from "@/models/Business";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ success: false, error: "ID is required" }, { status: 400 });
    }

    await dbConnect();
    const business = await Business.findById(id);

    if (!business) {
      return NextResponse.json({ success: false, error: "Business strategy not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: business });
  } catch (error: any) {
    console.error("Error fetching business:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
