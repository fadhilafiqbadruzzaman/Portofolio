import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const localPdf = path.join(process.cwd(), "public", "cv.pdf");
  if (fs.existsSync(localPdf)) {
    const file = fs.readFileSync(localPdf);
    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="cv.pdf"',
      },
    });
  }
  return NextResponse.redirect(new URL("/id/resume", request.url));
}
