import type { Consumer } from "kafkajs";

import kafka from "../config/kafka.js";
import { UserProfile } from "../model/index.js";
import type { UserRegisteredEvent } from "../events/user-registered.event.js";

const topic =
  process.env.KAFKA_USER_REGISTERED_TOPIC || "user.registered";

let consumer: Consumer | null = null;

const isValidEvent = (
  value: unknown
): value is UserRegisteredEvent => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const event = value as Record<string, unknown>;

  if (
    event.eventType !== "UserRegistered" ||
    event.version !== 1 ||
    typeof event.eventId !== "string" ||
    typeof event.occurredAt !== "string" ||
    !event.data ||
    typeof event.data !== "object"
  ) {
    return false;
  }

  const data = event.data as Record<string, unknown>;

  return (
    typeof data.authUserId === "string" &&
    typeof data.firstName === "string" &&
    typeof data.lastName === "string" &&
    (data.phone === undefined ||
      data.phone === null ||
      typeof data.phone === "string")
  );
};

export const startUserRegisteredConsumer = async (): Promise<void> => {
  consumer = kafka.consumer({
    groupId: process.env.KAFKA_GROUP_ID || "user-service-group",
  });

  await consumer.connect();

  await consumer.subscribe({
    topic,
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message, partition, topic: messageTopic }) => {
      if (!message.value) {
        console.error("Received empty Kafka message", {
          topic: messageTopic,
          partition,
        });
        return;
      }

      let parsed: unknown;

      try {
        parsed = JSON.parse(message.value.toString());
      } catch {
        console.error("Invalid JSON in UserRegistered event", {
          topic: messageTopic,
          partition,
        });
        return;
      }

      if (!isValidEvent(parsed)) {
        console.error("Invalid UserRegistered event payload", {
          topic: messageTopic,
          partition,
        });
        return;
      }

      const event = parsed;

      try {
        const [, created] = await UserProfile.findOrCreate({
          where: {
            authUserId: event.data.authUserId,
          },
          defaults: {
            authUserId: event.data.authUserId,
            firstName: event.data.firstName.trim(),
            lastName: event.data.lastName.trim(),
            phone: event.data.phone ?? null,
          },
        });

        if (created) {
          console.log("User profile created from Kafka event", {
            eventId: event.eventId,
            authUserId: event.data.authUserId,
          });
        } else {
          console.log("User profile already exists; duplicate event ignored", {
            eventId: event.eventId,
            authUserId: event.data.authUserId,
          });
        }
      } catch (error) {
        console.error("Failed to process UserRegistered event", {
          eventId: event.eventId,
          error,
        });

        // Throwing allows KafkaJS to treat this message as failed
        // rather than silently acknowledging the processing failure.
        throw error;
      }
    },
  });

  console.log(`Subscribed to Kafka topic: ${topic}`);
};

export const stopUserRegisteredConsumer = async (): Promise<void> => {
  if (consumer) {
    await consumer.disconnect();
    consumer = null;
    console.log("UserRegistered Kafka consumer disconnected");
  }
};