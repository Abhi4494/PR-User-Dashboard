import { z } from "zod";

export const LoginBody = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export type LoginBody = z.infer<typeof LoginBody>;

export const ProfileParams = z.object({
  registrationId: z.coerce.number().int().positive(),
});
export type ProfileParams = z.infer<typeof ProfileParams>;
