import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Journey } from '@/models/Journey';
import mongoose from 'mongoose';

// PUT /api/journeys/[id]/progress
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid journey ID' }, { status: 400 });
    }

    const body = await req.json();
    const { level, score, timeSpent } = body;

    const updateData: Record<string, unknown> = {};
    if (level !== undefined) updateData['analytics.levels_completed'] = level;
    if (score !== undefined) updateData['metrics.total_score'] = score;
    if (timeSpent !== undefined) updateData['analytics.session_duration_sec'] = timeSpent;

    const journey = await Journey.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!journey) return NextResponse.json({ error: 'Journey not found' }, { status: 404 });
    return NextResponse.json({ message: 'Progress updated' });
  } catch (err) {
    console.error('Update progress error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
