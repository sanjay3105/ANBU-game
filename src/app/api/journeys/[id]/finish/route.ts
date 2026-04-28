import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Journey } from '@/models/Journey';
import mongoose from 'mongoose';

// POST /api/journeys/[id]/finish
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid journey ID' }, { status: 400 });
    }

    const body = await req.json();
    const { finalScore, endingType, traits, metrics } = body;

    const endingTitles: Record<string, string> = {
      celestial: 'Celestial Bond',
      resilient: 'Unbreakable Shore',
      passionate: 'Blazing Thread',
      grounded: 'Quiet Root',
    };

    const journey = await Journey.findByIdAndUpdate(
      id,
      {
        $set: {
          status: 'completed',
          end_time: new Date(),
          'metrics.total_score': finalScore || 0,
          'metrics.memory_score': metrics?.memScore || 0,
          'metrics.memory_attempts': metrics?.memAttempts || 0,
          'metrics.puzzle_correct': metrics?.puzzleCorrect || 0,
          'metrics.reflex_hits': metrics?.reflexHits || 0,
          'metrics.reflex_misses': metrics?.reflexMiss || 0,
          ending: {
            type: endingType,
            traits: traits || [],
            title: endingTitles[endingType] || endingType,
          },
        },
      },
      { new: true }
    );

    if (!journey) return NextResponse.json({ error: 'Journey not found' }, { status: 404 });
    return NextResponse.json({ message: 'Journey completed', journey });
  } catch (err) {
    console.error('Finish journey error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
