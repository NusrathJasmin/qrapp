import { createSlice } from "@reduxjs/toolkit";

export const initialEventState = {
  brand_logo: "",
  organizer: "Tech Corp",
  title: "AI & Future Summit 2026",
  summary: "A conference on AI trends, startups, and innovation.",
  button_label: "Register Now",
  button_link: "https://example.com/register",
  start_datetime: "2026-05-15T09:00:00Z",
  end_datetime: "2026-05-15T17:00:00Z",
  address: "Lulu Convention Center, Kochi, Kerala",
  google_map_url: "https://maps.google.com/?q=Lulu+Convention+Center+Kochi",
  about: "Join industry leaders and experts discussing the future of AI.",
  show_card_background: true,
  enable_component: true,
  order: 2,
};

const eventSlice = createSlice({
  name: "eventSlice",
  initialState: initialEventState,
  reducers: {
    setEventData: (state, action) => ({ ...state, ...(action.payload || {}) }),
    updateEventData: (state, action) => {
      const { name, value } = action.payload || {};
      if (!name) return state;
      state[name] = value;
    },
    replaceEventData: (state, action) => ({ ...state, ...(action.payload || {}) }),
    resetEventData: () => ({ ...initialEventState }),
  },
});

export const { setEventData, updateEventData, replaceEventData, resetEventData } =
  eventSlice.actions;

export const selectEventData = (state) => state.eventSlice;

export default eventSlice.reducer;
