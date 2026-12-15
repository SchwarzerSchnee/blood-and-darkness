export interface NavigationItem {
  label: string;
  path: string;
}

export const navigationItems: NavigationItem[] = [
  { label: "Home", path: "/" },
  { label: "Hades", path: "/hades/companion" },
  { label: "Hades II", path: "/hades2/companion" },
];