/** Default form fields for Event Ticket (home flow + reset). Shown in preview until the user edits. */
export const eventTicketFormDefaults = {
    event_name: "Spring Design Summit 2026",
    customer_name: "Alex Rivera",
    description:
      "Full-day conference with keynotes, hands-on workshops, and evening networking.",
    venue: "Riverside Convention Center — Hall A",
    start_time: "2026-04-10T10:00",
    end_time: "2026-04-10T18:00",
    event_photo: "",
    event_photo_link: "",
    source_media_asset: null,
    event_photo_filename: "",
    show_logo_on_ticket: false,
    logo_photo: "",
    logo_photo_link: "",
    logo_source_media_asset: null,
    logo_photo_filename: "",
    show_qr_on_ticket: true,
  };
  
  /** Input `placeholder` hints (educational; not the same as prefilled defaults). */
  export const eventTicketFieldPlaceholders = {
    event_name: "e.g. Annual Tech Meetup 2026",
    customer_name: "e.g. Jamie Chen",
    description: "Short summary guests see on the ticket…",
    venue: "e.g. City Arena, Downtown",
    event_photo_link: "https://example.com/your-event-banner.jpg",
  };
  
  export const initialEventTicketHomeState = {
    show_card_background: true,
    fields: { ...eventTicketFormDefaults },
  };
  