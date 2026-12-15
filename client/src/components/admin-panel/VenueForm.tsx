import { useEffect, useState, type FormEvent } from "react";
import type { Venue, VenueRequest, VenueZone } from "../../services/venueService.tsx";

interface VenueFormProps {
    editingVenue: Venue | null;
    onSubmit: (data: VenueRequest) => Promise<void>;
    onCancel: () => void;
}

export function VenueForm({ editingVenue, onSubmit, onCancel }: VenueFormProps) {
    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [address, setAddress] = useState("");
    const [capacity, setCapacity] = useState(0);
    const [description, setDescription] = useState("");
    const [zones, setZones] = useState<VenueZone[]>([]);

    useEffect(() => {
        if (editingVenue) {
            setName(editingVenue.name);
            setCity(editingVenue.city);
            setAddress(editingVenue.address);
            setCapacity(editingVenue.capacity);
            setDescription(editingVenue.description ?? "");
            setZones(editingVenue.zones.map((z) => ({ zoneName: z.zoneName, capacity: z.capacity })));
        } else {
            setName("");
            setCity("");
            setAddress("");
            setCapacity(0);
            setDescription("");
            setZones([]);
        }
    }, [editingVenue]);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        await onSubmit({ name, city, address, capacity, description, zones });
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white border border-[#ddd] p-4 space-y-3">
            <h2 className="font-bold">{editingVenue ? "Edytuj obiekt" : "Dodaj obiekt"}</h2>

            <div className="grid grid-cols-2 gap-2">
                <input className="border p-2" placeholder="Nazwa" value={name} onChange={(e) => setName(e.target.value)} />
                <input className="border p-2" placeholder="Miasto" value={city} onChange={(e) => setCity(e.target.value)} />
                <input className="border p-2" placeholder="Adres" value={address} onChange={(e) => setAddress(e.target.value)} />
                <input className="border p-2" type="number" placeholder="Pojemność" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
            </div>

            <input className="border p-2 w-full" placeholder="Opis (opcjonalnie)" value={description} onChange={(e) => setDescription(e.target.value)} />

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">Strefy</span>
                    <button
                        type="button"
                        onClick={() => setZones([...zones, { zoneName: "", capacity: 0 }])}
                        className="text-sm px-2 py-1 border border-[#ccc] cursor-pointer"
                    >
                        + Dodaj strefę
                    </button>
                </div>

                {zones.map((z, i) => (
                    <div key={i} className="flex gap-2">
                        <input
                            className="border p-1.5 flex-1"
                            placeholder="Nazwa strefy"
                            value={z.zoneName}
                            onChange={(e) => {
                                const copy = [...zones];
                                copy[i].zoneName = e.target.value;
                                setZones(copy);
                            }}
                        />
                        <input
                            className="border p-1.5 w-28"
                            type="number"
                            placeholder="Miejsca"
                            value={z.capacity}
                            onChange={(e) => {
                                const copy = [...zones];
                                copy[i].capacity = Number(e.target.value);
                                setZones(copy);
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setZones(zones.filter((_, idx) => idx !== i))}
                            className="px-2 text-red-600 border border-[#ccc] cursor-pointer"
                        >
                            X
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                <button type="submit" className="px-4 py-2 bg-[#333] text-white cursor-pointer">
                    {editingVenue ? "Zapisz zmiany" : "Dodaj"}
                </button>
                {editingVenue && (
                    <button type="button" onClick={onCancel} className="px-4 py-2 border border-[#ccc] cursor-pointer">
                        Anuluj
                    </button>
                )}
            </div>
        </form>
    );
}