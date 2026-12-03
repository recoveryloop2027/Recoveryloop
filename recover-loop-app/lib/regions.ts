// Body regions for the 3D body map. Expanded from the original 12 now that the
// side views make extra areas easy to tap (side of torso, outer hip, hip flexor, inner thigh, shin).

export type Side = "LEFT" | "RIGHT" | "CENTRE";

export type RegionId =
  | "NECK"
  | "UPPER_BACK"
  | "SHOULDER"
  | "CHEST"
  | "SIDE_TORSO"
  | "LOWER_BACK"
  | "UPPER_ARM"
  | "FOREARM_WRIST"
  | "GLUTE"
  | "OUTER_HIP"
  | "HIP_FLEXOR"
  | "QUAD"
  | "INNER_THIGH"
  | "HAMSTRING"
  | "KNEE"
  | "SHIN"
  | "CALF"
  | "FOOT_ANKLE";

// Every area has a left and a right, so clients and therapists can say which side.
// ("CENTRE" stays in the Side type for records made before this change.)
export const regions: Record<RegionId, { label: string; paired: boolean; group: string }> = {
  NECK: { label: "Neck", paired: true, group: "Head and neck" },
  UPPER_BACK: { label: "Upper back", paired: true, group: "Back" },
  SHOULDER: { label: "Shoulder", paired: true, group: "Arms and shoulders" },
  CHEST: { label: "Chest", paired: true, group: "Torso" },
  SIDE_TORSO: { label: "Side of torso", paired: true, group: "Torso" },
  LOWER_BACK: { label: "Lower back", paired: true, group: "Back" },
  UPPER_ARM: { label: "Upper arm", paired: true, group: "Arms and shoulders" },
  FOREARM_WRIST: { label: "Forearm and wrist", paired: true, group: "Arms and shoulders" },
  GLUTE: { label: "Glute", paired: true, group: "Hips" },
  OUTER_HIP: { label: "Outer hip / IT band", paired: true, group: "Hips" },
  HIP_FLEXOR: { label: "Front of hip", paired: true, group: "Hips" },
  QUAD: { label: "Front thigh (quad)", paired: true, group: "Legs" },
  INNER_THIGH: { label: "Inner thigh", paired: true, group: "Legs" },
  HAMSTRING: { label: "Back thigh (hamstring)", paired: true, group: "Legs" },
  KNEE: { label: "Knee", paired: true, group: "Legs" },
  SHIN: { label: "Shin", paired: true, group: "Legs" },
  CALF: { label: "Calf", paired: true, group: "Legs" },
  FOOT_ANKLE: { label: "Foot and ankle", paired: true, group: "Legs" },
};

export const regionIds = Object.keys(regions) as RegionId[];

/** A spot is one clickable area: a region plus a side, e.g. "CALF.LEFT". */
export type SpotKey = `${RegionId}.${Side}`;

export function spotKey(region: RegionId, side: Side): SpotKey {
  return `${region}.${side}`;
}

export function parseSpot(key: SpotKey): { region: RegionId; side: Side } {
  const [region, side] = key.split(".") as [RegionId, Side];
  return { region, side };
}

export function spotLabel(key: SpotKey): string {
  const { region, side } = parseSpot(key);
  const name = regions[region].label;
  if (side === "CENTRE") return name;
  return `${side === "LEFT" ? "Left" : "Right"} ${name.charAt(0).toLowerCase()}${name.slice(1)}`;
}

export const allSpots: SpotKey[] = regionIds.flatMap((id) =>
  regions[id].paired ? [spotKey(id, "LEFT"), spotKey(id, "RIGHT")] : [spotKey(id, "CENTRE")],
);

export const techniques = [
  "Deep tissue",
  "Sports massage",
  "Trigger point",
  "Myofascial release",
  "Soft tissue release",
  "Muscle energy technique",
  "Stretching",
  "Cupping",
  "Kinesiology taping",
  "Other",
] as const;
export type Technique = (typeof techniques)[number];
