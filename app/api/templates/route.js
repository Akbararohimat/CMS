import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const token = request.cookies.get("cms_auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Sesi login tidak ditemukan." },
        { status: 401 },
      );
    }

    const response = await fetch(
      `${process.env.CMS_API_URL}/templates`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    const result = await response.json();

    return NextResponse.json(result, {
      status: response.status,
    });
  } catch (error) {
    console.error("Template API error:", error);

    return NextResponse.json(
      { message: "Tidak dapat terhubung ke server." },
      { status: 503 },
    );
  }
}
