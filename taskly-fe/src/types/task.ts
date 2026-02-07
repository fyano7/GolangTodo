export type Task = {
    id?: string;
    userId?: string;
    title: string;
    description: string;
    label: string;
    status: string;
    createdAt?: Date;
    updatedAt?: Date;

}