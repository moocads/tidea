interface Window {
  oaiq?: {
    (command: "measure", event: "page_viewed" | "contents_viewed", data: {type: "contents"}): void;
    (
      command: "measure",
      event: "custom",
      data: {type: "custom"},
      options: {custom_event_name: "walmart_click"},
    ): void;
  };
}
