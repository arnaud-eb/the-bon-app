import { sortDaysOfWeek } from "./utils";

describe("sortDaysOfWeek", () => {
  it("should sort an array of days into the correct weekday order", () => {
    const unsortedDays = ["Wednesday", "Monday", "Friday", "Tuesday"];
    const expectedOrder = ["Monday", "Tuesday", "Wednesday", "Friday"];
    expect(sortDaysOfWeek(unsortedDays)).toEqual(expectedOrder);
  });

  it("should handle an already sorted array", () => {
    const sortedDays = ["Monday", "Thursday", "Saturday"];
    expect(sortDaysOfWeek(sortedDays)).toEqual(sortedDays);
  });

  it("should handle an array with a single day", () => {
    const singleDay = ["Friday"];
    expect(sortDaysOfWeek(singleDay)).toEqual(singleDay);
  });

  it("should return an empty array when given an empty array", () => {
    const emptyArray: string[] = [];
    expect(sortDaysOfWeek(emptyArray)).toEqual([]);
  });

  it("should correctly sort all seven days of the week", () => {
    const allDays = [
      "Saturday",
      "Monday",
      "Thursday",
      "Sunday",
      "Wednesday",
      "Friday",
      "Tuesday",
    ];
    const expectedOrder = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    expect(sortDaysOfWeek(allDays)).toEqual(expectedOrder);
  });

  it("should not modify the original array", () => {
    const originalArray = ["Wednesday", "Monday", "Friday"];
    sortDaysOfWeek(originalArray);
    expect(originalArray).toEqual(["Wednesday", "Monday", "Friday"]);
  });
});
