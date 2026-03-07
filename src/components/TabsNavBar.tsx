"use client";

import { Group, Tabs, Text } from "@mantine/core";
import { NavLinks } from "@app/navigation";
import styles from "@styles/shared.module.css";

const links = [
  { label: "Home", href: NavLinks.home },
  { label: "Blog", href: NavLinks.blog },
  { label: "About", href: NavLinks.about },
];

export function TabsNavBar() {
  return (
    <Group className={styles.navbar}>
      <Text className={styles.app_title}>Coffee Blog</Text>
      <Tabs defaultValue={NavLinks.home}>
        <Tabs.List>
          {links.map((link) => (
            <Tabs.Tab key={link.href} value={link.href}>
              {link.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>
    </Group>
  );
}
