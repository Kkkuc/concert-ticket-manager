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

export async function approveCoordinator(userId: string): Promise<void> {
    await apiClient.post(`/admin/coordinators/${userId}/approve`);
}

export async function rejectCoordinator(userId: string, reason: string): Promise<void> {
    await apiClient.post(`/admin/coordinators/${userId}/reject`, { reason });
}