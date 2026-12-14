import { useEffect, useState } from "react";
import { getPending, type PendingCoordinator } from  "../services/coordinatorService";


export default function PendingCoordinatorsPage() {
    const [coordiantors, setCoordiantors] = useState<PendingCoordinator[]>([]);
    
    async function loadCoordiantors() {
        const data = await  getPendingCoordinators(coordiantors);
        setCoordiantors(data);
    }
    
    useEffect(() => {
        loadCoordiantors();
    }, []);
    
    return (
        <div>
            <h1>Pending Coordinators</h1>

            {coordiantors.map((coordinator => (
            <div key={coordinator.userId}>
                <p>{coordiantor.firstName}</p>
                <p>{coord   iantor.lastName}</p>
                <p>{coordiantor.email}</p>
                <p>{coordiantor.organizationName}</p>
                <p>{coordiantor.nip}</p>
                <p>{coordiantor.bankAccountNumber}</p>
            </div>
            
            ))}
        </div>
    );
    
}   