import service from "../../service.mjs";

const { db } = service.load();

export const authRepository = {
  findByUsername(username: string) {
    return db.client.orm.public.User
      .select("id", "username", "passwordHash")
      .where({ username })
      .first();
  },

  findById(id: string) {
    return db.client.orm.public.User
      .select("id", "username", "createdAt")
      .first({ id });
  },
};
