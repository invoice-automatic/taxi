import { z } from 'zod';

// Shared schema for enquiry data. Keep it permissive (passthrough) so
// extra fields (e.g. isAirportPickup) are preserved when parsing.
export const enquirySchema = z
  .object({
    pickup: z.string().min(1, 'Pickup is required'),
    dropoff: z.string().min(1, 'Dropoff is required'),
    date: z.string().min(1, 'Date is required'),
    time: z.string().min(1, 'Time is required'),
    name: z.string().min(1, 'Name is required'),
    phone: z.string().min(1, 'Phone is required'),
    email: z.string().min(1, 'Email is required').email('Invalid email format'),
    flightNumber: z.string().optional(),
    passengers: z.string().optional(),
    handcarry: z.string().optional(),
    suitcase: z.string().optional(),
    isAirportPickup: z.boolean().optional(), // Add this field
  })
  .passthrough()
  .superRefine((data, ctx) => {
    // Check if pickup contains airport keywords
    const airportKeywords = ['airport', 'lhr', 'heathrow', 'gatwick', 'stansted', 'luton'];
    const isAirportPickup = airportKeywords.some(keyword => 
      data.pickup.toLowerCase().includes(keyword)
    );

    // If it's an airport pickup, require flight number
    if (isAirportPickup && (!data.flightNumber || data.flightNumber.trim() === '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Flight number is required for airport pickups',
        path: ['flightNumber'],
      });
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

/**
 * Convert Zod error to a simple { field: message } map suitable for UI consumption.
 */
export function zodErrorToFieldMap(err: unknown): Record<string, string> {
  const map: Record<string, string> = {};
  if (!err || typeof err !== 'object') return map;
  if (err instanceof z.ZodError) {
    // dedupe by path
    for (const issue of err.issues) {
      const path = Array.isArray(issue.path) && issue.path.length ? String(issue.path[0]) : '_error';
      if (!map[path]) map[path] = issue.message;
    }
  }
  return map;
}