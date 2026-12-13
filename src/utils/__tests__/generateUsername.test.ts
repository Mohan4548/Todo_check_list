import { USER_NAME_MAX_LENGTH } from "../../constants";
import { generateDefaultUsername } from "../generateUsername";

describe("generateDefaultUsername", () => {
  it("generates a non-empty username within USER_NAME_MAX_LENGTH", () => {
    for (let i = 0; i < 20; i++) {
      const username = generateDefaultUsername();
      expect(username.length).toBeGreaterThan(0);
      expect(username.length).toBeLessThanOrEqual(USER_NAME_MAX_LENGTH);
      expect(username).toMatch(/^[A-Za-z]+_\d{4}$/);
    }
  });
});
