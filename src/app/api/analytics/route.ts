import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Journey } from '@/models/Journey';

// GET /api/analytics
export async function GET() {
  try {
    await connectDB();

    const [totalJourneys, completedJourneys, endingBreakdown, avgScore] = await Promise.all([
      Journey.countDocuments(),
      Journey.countDocuments({ status: 'completed' }),
      Journey.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: '$ending.type', count: { $sum: 1 } } },
      ]),
      Journey.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: null, avg: { $avg: '$metrics.total_score' } } },
      ]),
    ]);

    return NextResponse.json({
      totalJourneys,
      completedJourneys,
      completionRate: totalJourneys > 0 ? Math.round((completedJourneys / totalJourneys) * 100) : 0,
      endingBreakdown,
      averageScore: Math.round(avgScore[0]?.avg || 0),
    });
  } catch (err) {
    console.error('Analytics error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
