import { apiClient } from "../api/apiClient.ts";


export interface PendingCoordinator{
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    organizationName: string;
    nip: string;
    bankAccountNumber: string;
}

export async function getPendingCoordinators(): Promise<PendingCoordinator[]> {
    const { data } = await apiClient.get<PendingCoordinator[]>("/admin/coordinators");
    return data;
}

