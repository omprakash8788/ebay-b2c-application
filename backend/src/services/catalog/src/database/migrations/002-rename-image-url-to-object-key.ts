
import type { QueryInterface } from "sequelize";

interface MigrationParams {
  context: QueryInterface;
}

export const up = async ({
  context,
}: MigrationParams): Promise<void> => {
  await context.renameColumn(
    "product_images",
    "image_url",
    "object_key"
  );
};

export const down = async ({
  context,
}: MigrationParams): Promise<void> => {
  await context.renameColumn(
    "product_images",
    "object_key",
    "image_url"
  );
};
