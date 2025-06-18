import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getAppBaseUrl, buildAppUrl } from "./url-utils";

describe("URL Utils", () => {
  // Store original env value to restore after tests
  const originalNextPublicAppUrl = process.env.NEXT_PUBLIC_APP_URL;

  afterEach(() => {
    // Restore original environment variable after each test
    if (originalNextPublicAppUrl !== undefined) {
      process.env.NEXT_PUBLIC_APP_URL = originalNextPublicAppUrl;
    } else {
      delete process.env.NEXT_PUBLIC_APP_URL;
    }
  });

  describe("getAppBaseUrl", () => {
    it("should return NEXT_PUBLIC_APP_URL when environment variable is set", () => {
      process.env.NEXT_PUBLIC_APP_URL = "https://test.thebond.lu";

      const result = getAppBaseUrl();

      expect(result).toBe("https://test.thebond.lu");
    });

    it("should return fallback URL when NEXT_PUBLIC_APP_URL is undefined", () => {
      delete process.env.NEXT_PUBLIC_APP_URL;

      const result = getAppBaseUrl();

      expect(result).toBe("https://www.thebond.lu");
    });

    it("should return fallback URL when NEXT_PUBLIC_APP_URL is empty string", () => {
      process.env.NEXT_PUBLIC_APP_URL = "";

      const result = getAppBaseUrl();

      expect(result).toBe("https://www.thebond.lu");
    });

    it("should return fallback URL when NEXT_PUBLIC_APP_URL is whitespace only", () => {
      process.env.NEXT_PUBLIC_APP_URL = "   ";

      const result = getAppBaseUrl();

      expect(result).toBe("https://www.thebond.lu");
    });

    it("should handle localhost URLs correctly", () => {
      process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000";

      const result = getAppBaseUrl();

      expect(result).toBe("http://localhost:3000");
    });
  });

  describe("buildAppUrl", () => {
    describe("with NEXT_PUBLIC_APP_URL set", () => {
      beforeEach(() => {
        process.env.NEXT_PUBLIC_APP_URL = "https://test.thebond.lu";
      });

      it("should build URL with path starting with slash", () => {
        const result = buildAppUrl("/auth/action");

        expect(result).toBe("https://test.thebond.lu/auth/action");
      });

      it("should build URL with path not starting with slash", () => {
        const result = buildAppUrl("auth/action");

        expect(result).toBe("https://test.thebond.lu/auth/action");
      });

      it("should handle just slash as path", () => {
        const result = buildAppUrl("/");

        expect(result).toBe("https://test.thebond.lu/");
      });

      it("should handle empty string as path", () => {
        const result = buildAppUrl("");

        expect(result).toBe("https://test.thebond.lu/");
      });

      it("should build complex nested paths correctly", () => {
        const result = buildAppUrl("/admin/registrations/123");

        expect(result).toBe("https://test.thebond.lu/admin/registrations/123");
      });

      it("should handle paths with query parameters", () => {
        const result = buildAppUrl(
          "/auth/action?mode=resetPassword&oobCode=123"
        );

        expect(result).toBe(
          "https://test.thebond.lu/auth/action?mode=resetPassword&oobCode=123"
        );
      });

      it("should handle paths with hash fragments", () => {
        const result = buildAppUrl("/events#upcoming");

        expect(result).toBe("https://test.thebond.lu/events#upcoming");
      });
    });

    describe("with fallback URL (NEXT_PUBLIC_APP_URL not set)", () => {
      beforeEach(() => {
        delete process.env.NEXT_PUBLIC_APP_URL;
      });

      it("should build URL with fallback base and path starting with slash", () => {
        const result = buildAppUrl("/complete-registration");

        expect(result).toBe("https://www.thebond.lu/complete-registration");
      });

      it("should build URL with fallback base and path not starting with slash", () => {
        const result = buildAppUrl("complete-registration");

        expect(result).toBe("https://www.thebond.lu/complete-registration");
      });

      it("should handle admin paths with fallback URL", () => {
        const result = buildAppUrl("/admin");

        expect(result).toBe("https://www.thebond.lu/admin");
      });

      it("should handle auth action paths with fallback URL", () => {
        const result = buildAppUrl("/auth/action");

        expect(result).toBe("https://www.thebond.lu/auth/action");
      });
    });

    describe("edge cases", () => {
      it("should handle base URL without trailing slash", () => {
        process.env.NEXT_PUBLIC_APP_URL = "https://test.thebond.lu";

        const result = buildAppUrl("/api/test");

        expect(result).toBe("https://test.thebond.lu/api/test");
      });

      it("should handle base URL with trailing slash", () => {
        process.env.NEXT_PUBLIC_APP_URL = "https://test.thebond.lu/";

        const result = buildAppUrl("/api/test");

        expect(result).toBe("https://test.thebond.lu//api/test");
      });

      it("should not double-encode already encoded paths", () => {
        const result = buildAppUrl("/search?q=hello%20world");

        expect(result).toContain("hello%20world");
      });

      it("should handle special characters in paths", () => {
        const result = buildAppUrl("/events/café-meetup");

        expect(result).toContain("/events/café-meetup");
      });
    });

    describe("real-world usage scenarios", () => {
      it("should build password reset action URLs correctly", () => {
        process.env.NEXT_PUBLIC_APP_URL = "https://thebond.lu";

        const result = buildAppUrl("/auth/action");

        expect(result).toBe("https://thebond.lu/auth/action");
      });

      it("should build welcome email completion URLs correctly", () => {
        process.env.NEXT_PUBLIC_APP_URL = "https://thebond.lu";

        const result = buildAppUrl("/complete-registration");

        expect(result).toBe("https://thebond.lu/complete-registration");
      });

      it("should build admin URLs correctly", () => {
        process.env.NEXT_PUBLIC_APP_URL = "https://thebond.lu";

        const result = buildAppUrl("/admin");

        expect(result).toBe("https://thebond.lu/admin");
      });

      it("should work with localhost development URLs", () => {
        process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000";

        const result = buildAppUrl("/api/test");

        expect(result).toBe("http://localhost:3000/api/test");
      });
    });
  });

  describe("integration between functions", () => {
    it("should work consistently when getAppBaseUrl is used in buildAppUrl", () => {
      process.env.NEXT_PUBLIC_APP_URL = "https://staging.thebond.lu";

      const baseUrl = getAppBaseUrl();
      const fullUrl = buildAppUrl("/test");

      expect(fullUrl).toContain(baseUrl);
      expect(fullUrl).toBe("https://staging.thebond.lu/test");
    });

    it("should maintain consistency with fallback URLs", () => {
      delete process.env.NEXT_PUBLIC_APP_URL;

      const baseUrl = getAppBaseUrl();
      const fullUrl = buildAppUrl("/test");

      expect(baseUrl).toBe("https://www.thebond.lu");
      expect(fullUrl).toBe("https://www.thebond.lu/test");
      expect(fullUrl).toContain(baseUrl);
    });
  });
});
