import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { scenarios, volunteerStation, volunteerLocation, mapCenter, type ScenarioId } from '@/lib/firealert';

export default function AreaMap({ scenario, selected, onSelect, recenter }: { scenario: ScenarioId; selected: number | null; onSelect: (id: number) => void; recenter: number }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const sensor = useRef<Marker | null>(null);
  const selectRef = useRef(onSelect);
  const stateRef = useRef({ scenario, selected });
  selectRef.current = onSelect;
  stateRef.current = { scenario, selected };
  useEffect(() => {
    let cancelled = false;
    let resize: ResizeObserver | undefined;
    void import('leaflet').then(L => {
      if (cancelled || !container.current) return;
      const instance = L.map(container.current, { zoomControl: false, scrollWheelZoom: true }).setView(mapCenter, 15);
      map.current = instance;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 19 }).addTo(instance);
      L.control.zoom({ position: 'bottomright', zoomInTitle: 'Μεγέθυνση', zoomOutTitle: 'Σμίκρυνση' }).addTo(instance);
      const location = L.marker([volunteerLocation.lat, volunteerLocation.lng], { icon: L.divIcon({ className: 'user-location', html: '<span></span>', iconSize: [26, 26], iconAnchor: [13, 13] }) }).addTo(instance);
      location.bindTooltip(volunteerLocation.label, { permanent: true, direction: 'top', offset: [0, -14] }).bindPopup('Θέση Νίκου · Προσομοίωση');
      location.getElement()?.setAttribute('aria-label', volunteerLocation.label);
      const station = volunteerStation;
      const marker = L.marker([station.lat, station.lng], { icon: L.divIcon({ className: 'station-marker', html: '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 19V9m-4 10h8M8 5a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 2a10 10 0 0 0 0 14M19 2a10 10 0 0 1 0 14"/><circle cx="12" cy="7" r="2"/></svg></span>', iconSize: [42, 42], iconAnchor: [21, 21] }) }).addTo(instance);
      marker.bindTooltip('Αισθητήρας καπνού', { permanent: true, direction: 'left', offset: [-20, 0] });
      marker.on('click', () => selectRef.current(station.id));
      marker.getElement()?.setAttribute('aria-label', 'Αισθητήρας καπνού · FA-02');
      sensor.current = marker;
      const element = marker.getElement();
      element?.classList.add(scenarios[stateRef.current.scenario].tone);
      element?.classList.toggle('selected', stateRef.current.selected === station.id);
      resize = new ResizeObserver(() => instance.invalidateSize());
      resize.observe(container.current);
    });
    return () => { cancelled = true; resize?.disconnect(); map.current?.remove(); map.current = null; sensor.current = null; };
    // Scenario and selection updates below preserve map position and zoom.
  }, []);
  useEffect(() => {
    const element = sensor.current?.getElement();
    element?.classList.remove('safe', 'warning', 'danger');
    element?.classList.add(scenarios[scenario].tone);
    element?.classList.toggle('selected', selected === volunteerStation.id);
  }, [scenario, selected]);
  useEffect(() => { map.current?.setView(mapCenter, 15); }, [recenter]);
  return <div ref={container} className="area-map" aria-label="Χάρτης Μουρνιών με τη θέση Νίκου και τον προσομοιωμένο αισθητήρα FA-02" />;
}
