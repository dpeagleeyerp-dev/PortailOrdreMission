import { modules } from "./modules";

export const navigation = modules.filter(
    module => module.id !== "hub"
);