import {
  Venue,
  VenueStatus,
  Court,
  TimeSlot,
  PricingRule,
} from "@repo/venue-service-db";

export type VenueType = Venue;

export type VenuesType = VenueType[];

export type CourtType = Court;

export type TimeSlotType = TimeSlot;

export type PricingRuleType = PricingRule;
