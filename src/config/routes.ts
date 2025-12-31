import { Route } from "expo-router";

export const ROUTE = {
  index: "/",

  //Auth routes

  //tabs
  "tabs.profile": "/(tabs)/profile",
  "tabs.call": "/(tabs)/call",
  "tabs.chat": "/(tabs)/chat",
} as const satisfies Record<string, Route>;
