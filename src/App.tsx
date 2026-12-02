import { Route, Routes } from "react-router-dom";

import { GalleryTransitionProvider } from "@/components/transitions/GalleryTransitionProvider";
import EventsPage from "@/pages/EventsPage";
import GalleryPage from "@/pages/GalleryPage";
import HomePage from "@/pages/HomePage";
import JoinPage from "@/pages/JoinPage";

export default function App() {
  return (
    <GalleryTransitionProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/join" element={<JoinPage />} />
      </Routes>
    </GalleryTransitionProvider>
  );
}
