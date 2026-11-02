export const REMOTE_CONTROL_V1 = [
    "MAIN_FRAME",
    "BUTTON_LAYER",
    "CIRCUIT_BOARD",
    "FRONT_LED",
    "BATTERY_COMPARTMENT"
] as const;

export type productImageRemoteControlV1 = typeof REMOTE_CONTROL_V1[number];
