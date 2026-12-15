import { useEffect, useState } from "react";
import {
    createVenue,
    getVenues,
    toggleVenueActive,
    updateVenue,
    type Venue,
    type VenueRequest,
} from "../services/venueService.tsx";
import { VenueForm } from "../components/admin-panel/VenueForm.tsx";

export default function AdminPage() {
    const [venues, setVenues] = useState<Venue[]>([]);
    const [editingVenue, setEditingVenue] = useState<Venue | null>(null);
    const [error, setError] = useState("");

    async function loadVenues() {
        try {
            setVenues(await getVenues());
        } catch {
            setError("Failed to load venues.");
        }
    }

    useEffect(() => {
        loadVenues();
    }, []);

    async function handleSave(data: VenueRequest) {
        setError("");
        try {
            if (editingVenue) {
                await updateVenue(editingVenue.eventVenueId, data);
            } else {
                await createVenue(data);
            }
            setEditingVenue(null);
            await loadVenues();
        } catch {
            setError("Failed to save: check required fields and capacity > 0.");
        }
    }

    async function handleToggle(id: string) {
        await toggleVenueActive(id);
        await loadVenues();
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Panel Admina (Obiekty)</h1>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <VenueForm
                editingVenue={editingVenue}
                onSubmit={handleSave}
                onCancel={() => setEditingVenue(null)}
            />

            <div className="space-y-2">
                {venues.map((v) => (
                    <div key={v.eventVenueId} className="bg-white border border-[#ddd] p-4 flex justify-between items-center">
                        <div>
                            <p className="font-bold">
                                {v.name} {!v.isActive && <span className="text-red-600 text-xs">(nieaktywny)</span>}
                            </p>
                            <p className="text-sm text-[#666]">
                                {v.city}, {v.address} • Pojemność: {v.capacity} • Strefy: {v.zones.length}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => setEditingVenue(v)} className="px-3 py-1 border border-[#ccc] text-sm cursor-pointer">
                                Edytuj
                            </button>
                            <button onClick={() => handleToggle(v.eventVenueId)} className="px-3 py-1 border border-[#ccc] text-sm cursor-pointer">
                                {v.isActive ? "Dezaktywuj" : "Aktywuj"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}