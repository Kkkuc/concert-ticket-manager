import { useEffect, useState } from "react";
import { getPendingCoordinators, approveCoordinator, rejectCoordinator, type PendingCoordinator } from "../services/coordinatorService";


export default function PendingCoordinatorsPage() {
    const [coordinators, setCoordiantors] = useState<PendingCoordinator[]>([]);
    
    async function loadCoordiantors() {
        const data = await  getPendingCoordinators();
        setCoordiantors(data);
    }
    
    async function handleApprove(userId: string) {
        await approveCoordinator(userId);
        loadCoordiantors();
    }
    
    async function handleReject(userId: string) {
        const reason = prompt("REJECT REASON:");
        if(!reason) {
            return;
        }
        await rejectCoordinator(userId, reason);
        loadCoordiantors();
    }
    
    useEffect(() => {
        loadCoordiantors();
    }, []);

    return (
        <div>
            <h1 className="mt-0 mb-3 text-xl font-bold">
                Pending Coordinators
            </h1>

            <div className="flex flex-col gap-3">
                {coordinators.map(coordinator => (
                    <div key={coordinator.userId} className="bg-white border border-[#ddd] rounded-lg p-4">
                        <p className="font-semibold">
                            {coordinator.firstName} {coordinator.lastName}
                        </p>
                        <p className="text-sm text-[#666]">{coordinator.email}</p>
                        <p className="text-sm mt-2">
                            {coordinator.organizationName}
                        </p>
                        <p> NIP: {coordinator.nip} </p>
                        <p>{coordinator.bankAccountNumber}</p>

                        <div className="mt-3 flex gap-2">
                            <button 
                                onClick={() => handleApprove(coordinator.userId)}
                                className="bg-green-600 text-white px-4 py-2 rounded">
                                Approve
                            </button>

                            <button 
                                onClick={() => handleReject(coordinator.userId)}
                                className="bg-red-600 text-white px-4 py-2 rounded">
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
    
}   