type HallTypes = "3D" | "2D" | "IMAX";
type HallCapacity = 75 | 125 | 200;
type HallStatus = "Active" | "Inactive";

export interface Halls {
    id: number,
    hall_num: number,
    hall_type: HallTypes,
    capacity: HallCapacity,
    status: HallStatus
}