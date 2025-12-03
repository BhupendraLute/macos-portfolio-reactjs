import { locations } from "#constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create(immer((set)=> ({
    activelocation: DEFAULT_LOCATION,

    setActiveLocation: (location) => set((state) => {
        if(!location || location === undefined) return;
        state.activelocation = location;
    }),

    resetActiveLocation: () => set((state) => {
        state.activelocation = DEFAULT_LOCATION;
    }),
})))

export default useLocationStore;