import { z } from "zod";

export const ProfileParams = z.object({
  registrationId: z.coerce.number().int().positive(),
});

export type ProfileParams = z.infer<typeof ProfileParams>;
