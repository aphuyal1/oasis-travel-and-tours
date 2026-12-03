import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import {
  journeys as starterJourneys,
  stories as starterStories,
  leaders as starterLeaders,
  siteDefaults,
  starterGoogleReviews,
  starterReviewVideos,
} from "@/data/library";
import { starterAirports } from "@/data/domestic";

async function readPublished(entityName, fallback) {
  if (!import.meta.env.VITE_BASE44_APP_ID) return fallback;
  try {
    const rows = await base44.entities[entityName].filter({ published: true }, "-created_date", 100);
    if (Array.isArray(rows) && rows.length) return rows;
  } catch (error) {
    console.warn(`Using the starter ${entityName} library`, error);
  }
  return fallback;
}

export function useJourneys() {
  const [items, setItems] = useState(starterJourneys);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    readPublished("Journey", starterJourneys).then((rows) => {
      if (!live) return;
      const sorted = [...rows].sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
      setItems(sorted);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);
  return { items, ready };
}

export function useStories() {
  const [items, setItems] = useState(starterStories);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    readPublished("Story", starterStories).then((rows) => {
      if (!live) return;
      setItems(rows);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);
  return { items, ready };
}

export function useLeaders() {
  const [items, setItems] = useState(starterLeaders);
  useEffect(() => {
    let live = true;
    readPublished("Leader", starterLeaders).then((rows) => {
      if (!live) return;
      setItems([...rows].sort((a, b) => (a.sort_order || 99) - (b.sort_order || 99)));
    });
    return () => {
      live = false;
    };
  }, []);
  return items;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState(siteDefaults);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    async function load() {
      if (!import.meta.env.VITE_BASE44_APP_ID) {
        setReady(true);
        return;
      }
      try {
        const rows = await base44.entities.SiteSettings.filter({ key: "main" }, "-updated_date", 1);
        if (live && Array.isArray(rows) && rows[0]) {
          setSettings({ ...siteDefaults, ...rows[0] });
        }
      } catch (error) {
        console.warn("Using starter site settings", error);
      } finally {
        if (live) setReady(true);
      }
    }
    load();
    return () => {
      live = false;
    };
  }, []);

  return { settings, ready };
}

export function useGoogleReviews() {
  const [items, setItems] = useState(starterGoogleReviews);
  useEffect(() => {
    let live = true;
    readPublished("GoogleReview", starterGoogleReviews).then((rows) => {
      if (!live) return;
      setItems([...rows].sort((a, b) => (a.sort_order || 99) - (b.sort_order || 99)));
    });
    return () => {
      live = false;
    };
  }, []);
  return items;
}

export function useReviewVideos() {
  const [items, setItems] = useState(starterReviewVideos);
  useEffect(() => {
    let live = true;
    readPublished("ReviewVideo", starterReviewVideos).then((rows) => {
      if (!live) return;
      setItems([...rows].sort((a, b) => (a.sort_order || 99) - (b.sort_order || 99)));
    });
    return () => {
      live = false;
    };
  }, []);
  return items;
}

export function useDomesticAirports() {
  const [items, setItems] = useState(starterAirports);
  useEffect(() => {
    let live = true;
    readPublished("DomesticAirport", starterAirports).then((rows) => {
      if (!live) return;
      setItems([...rows].sort((a, b) => (a.sort_order || 99) - (b.sort_order || 99) || a.city.localeCompare(b.city)));
    });
    return () => {
      live = false;
    };
  }, []);
  return items;
}

export async function submitInquiry(payload) {
  if (!import.meta.env.VITE_BASE44_APP_ID) {
    const key = "oasis_inquiries";
    const existing = JSON.parse(window.localStorage.getItem(key) || "[]");
    existing.unshift({ ...payload, status: "new", saved_at: new Date().toISOString() });
    window.localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
    return { stored: "local" };
  }
  await base44.entities.Inquiry.create({ status: "new", ...payload });
  return { stored: "desk" };
}
