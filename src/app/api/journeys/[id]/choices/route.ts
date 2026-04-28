import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Journey } from '@/models/Journey';
import mongoose from 'mongoose';

// POST /api/journeys/[id]/choices
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid journey ID' }, { status: 400 });
    }

    const body = await req.json();
    const { chapter, trait, points } = body;

    if (chapter === undefined || !trait) {
      return NextResponse.json({ error: 'chapter and trait are required' }, { status: 400 });
    }

    const journey = await Journey.findByIdAndUpdate(
      id,
      { $push: { choices: { chapter, trait, points: points || 0, timestamp: new Date() } } },
      { new: true }
    );

    if (!journey) return NextResponse.json({ error: 'Journey not found' }, { status: 404 });
    return NextResponse.json({ message: 'Choice recorded', choicesCount: journey.choices.length });
  } catch (err) {
    console.error('Record choice error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
