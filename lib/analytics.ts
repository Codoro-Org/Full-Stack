import { prisma } from './prisma';

export type AnalyticsEventType =
    | 'lesson_started'
    | 'lesson_completed'
    | 'xp_awarded'
    | 'streak_updated'
    | 'user_registered'
    | 'user_login';

export interface AnalyticsMetadata {
    [key: string]: unknown;
}

/**
 * Log an analytics event
 * @param userId - User ID
 * @param eventType - Type of event
 * @param metadata - Event-specific metadata
 */
export async function logEvent(
    userId: string,
    eventType: AnalyticsEventType,
    metadata: AnalyticsMetadata = {}
): Promise<void> {
    await prisma.analyticsEvent.create({
        data: {
            userId,
            eventType,
            metadata: JSON.stringify(metadata),
        },
    });
}

/**
 * Get user analytics events
 * @param userId - User ID
 * @param eventType - Optional filter by event type
 * @param limit - Max number of events to return
 */
export async function getUserEvents(
    userId: string,
    eventType?: AnalyticsEventType,
    limit = 100
) {
    const events = await prisma.analyticsEvent.findMany({
        where: {
            userId,
            ...(eventType && { eventType }),
        },
        orderBy: {
            createdAt: 'desc',
        },
        take: limit,
    });

    return events.map((event) => ({
        ...event,
        metadata: JSON.parse(event.metadata),
    }));
}
