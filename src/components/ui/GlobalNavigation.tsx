"use client";

import { CATEGORIES } from "@/lib/categories";
import StaggeredMenu from "./StaggeredMenu";

export function GlobalNavigation() {
  const menuItems = [
    { label: "Home", link: "/", exact: true },
    { label: "Moons", link: "/moons", exact: true },
    { label: "The Atlas", link: "/explore", exact: true },
    { 
      label: "Search", 
      link: "#", 
      ariaLabel: "Search the cosmos (Ctrl+K)",
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("open-omnisearch"));
      }
    },
    ...CATEGORIES.map((cat) => ({
      label: cat.title,
      link: `/explore/${cat.slug}`,
      children: cat.subcategories?.map(sub => ({
        label: sub.title,
        link: `/explore/${cat.slug}/${sub.slug}`,
      })),
    })),
  ];

  return (
    <StaggeredMenu
      position="right"
      items={menuItems}
      displaySocials={false}
      displayItemNumbering={false}
      menuButtonColor="#F0F2F5"
      openMenuButtonColor="#F0F2F5"
      changeMenuColorOnOpen={false}
      colors={["#0E1116", "#13161C"]}
      accentColor="#E2A03F"
      isFixed={true}
    />
  );
}
