import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Journey } from '@/models/Journey';

// POST /api/journeys/start
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { playerName, friendName, device } = body;

    if (!playerName || !friendName) {
      return NextResponse.json({ error: 'playerName and friendName are required' }, { status: 400 });
    }

    const journey = await Journey.create({
      player_name: playerName.slice(0, 20),
      friend_name: friendName.slice(0, 20),
      analytics: { device_type: device || 'unknown' },
    });

    return NextResponse.json({ journeyId: journey._id.toString(), message: 'Journey started' }, { status: 201 });
  } catch (err) {
    console.error('Start journey error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
