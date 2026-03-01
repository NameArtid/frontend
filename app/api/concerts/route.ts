import { NextResponse } from "next/server";

let concerts: any[] = [];

export async function POST(req: Request) {
    const body = await req.json();

    const newConcert = {
        id: Date.now(),
        name: body.name,
        total_seats: body.totalSeats,
        description: body.description,
    };

    concerts.push(newConcert);

    return NextResponse.json(newConcert, { status: 201 });
}

export async function GET() {
    return NextResponse.json(concerts);
}