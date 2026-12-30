export interface UserRegisteredEvent {
  eventId: string;
  eventType: "UserRegistered";
  version: 1;
  occurredAt: string;

  data: {
    authUserId: string;
    firstName: string;
    lastName: string;
    phone?: string | null;
  };
}

