import mongoose, { Schema, model, models } from 'mongoose';

const ChoiceSchema = new Schema({
  chapter: { type: Number, required: true },
  trait: { type: String, required: true },
  points: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
});

const MetricsSchema = new Schema({
  memory_score: { type: Number, default: 0 },
  memory_attempts: { type: Number, default: 0 },
  puzzle_correct: { type: Number, default: 0 },
  reflex_hits: { type: Number, default: 0 },
  reflex_misses: { type: Number, default: 0 },
  total_score: { type: Number, default: 0 },
});

const EndingSchema = new Schema({
  type: { type: String, enum: ['celestial', 'resilient', 'passionate', 'grounded'] },
  traits: [{ type: String }],
  title: { type: String },
});

const AnalyticsSchema = new Schema({
  device_type: { type: String },
  session_duration_sec: { type: Number, default: 0 },
  levels_completed: { type: Number, default: 0 },
  drop_off_level: { type: String },
});

const JourneySchema = new Schema(
  {
    player_name: { type: String, required: true, maxlength: 20 },
    friend_name: { type: String, required: true, maxlength: 20 },
    status: {
      type: String,
      enum: ['in_progress', 'completed', 'abandoned'],
      default: 'in_progress',
    },
    start_time: { type: Date, default: Date.now },
    end_time: { type: Date },
    metrics: { type: MetricsSchema, default: () => ({}) },
    choices: [ChoiceSchema],
    ending: { type: EndingSchema },
    analytics: { type: AnalyticsSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export const Journey = models.Journey || model('Journey', JourneySchema);
