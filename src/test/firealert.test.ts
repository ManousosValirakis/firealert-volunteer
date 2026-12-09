import { describe, it, expect } from 'vitest';
import { getMeasurements, scenarios, stations, initialSimulationState, simulationReducer, volunteerLocation } from '@/lib/firealert';

describe('FireAlert volunteer simulation rules', () => {
  it('starts in the official-warning scenario without acknowledgement', () => {
    expect(initialSimulationState.scenario).toBe('official');
    expect(initialSimulationState.acknowledged).toBe(false);
  });
  it('uses 28°C, 48% humidity and no smoke for normal conditions', () => {
    expect(getMeasurements('normal')).toEqual({ temperature: 28, humidity: 48, smoke: false });
  });
  it('uses 39°C, 19% humidity and smoke for an unconfirmed wildfire alert', () => {
    expect(getMeasurements('possible')).toEqual({ temperature: 39, humidity: 19, smoke: true });
    expect(scenarios.possible.tone).toBe('warning');
  });
  it('uses 39°C, 19% humidity and smoke for the fictional official emergency', () => {
    expect(getMeasurements('official')).toEqual({ temperature: 39, humidity: 19, smoke: true });
    expect(scenarios.official.tone).toBe('danger');
  });
  it('uses only the existing Mournies FA-02 station', () => {
    expect(stations.map(station => station.id)).toEqual([2]);
    expect(stations[0]).toMatchObject({ code: 'FA-02', lat: 35.477, lng: 24.020 });
  });
  it('keeps the simulated volunteer near Mournies and distinct from the station', () => {
    expect(volunteerLocation.lat).toBeGreaterThan(35.477);
    expect(volunteerLocation.lat).toBeLessThan(35.487);
    expect(volunteerLocation.lng).toBeGreaterThan(24.005);
    expect(volunteerLocation.lng).toBeLessThan(24.020);
  });
  it('acknowledges delivery without changing the active official warning or its readings', () => {
    const state = simulationReducer(initialSimulationState, { type: 'acknowledge' });
    expect(state.acknowledged).toBe(true);
    expect(state.scenario).toBe('official');
    expect(state.timestamp).toBe(initialSimulationState.timestamp);
    expect(getMeasurements(state.scenario)).toEqual({ temperature: 39, humidity: 19, smoke: true });
  });
  it('resets acknowledgement and triggers a new delivery when the same warning is selected again', () => {
    const acknowledged = simulationReducer(initialSimulationState, { type: 'acknowledge' });
    const state = simulationReducer(acknowledged, { type: 'scenario', scenario: 'official', timestamp: '14:00:00' });
    expect(state.acknowledged).toBe(false);
    expect(state.notificationVersion).toBe(1);
    expect(state.timestamp).toBe('14:00:00');
    expect(state.scenario).toBe('official');
  });
  it('updates risk and shared measurements when normal conditions are selected', () => {
    const state = simulationReducer(initialSimulationState, { type: 'scenario', scenario: 'normal', timestamp: '14:10:00' });
    expect(state.scenario).toBe('normal');
    expect(getMeasurements(state.scenario)).toEqual({ temperature: 28, humidity: 48, smoke: false });
    expect(state.acknowledged).toBe(false);
  });
});
