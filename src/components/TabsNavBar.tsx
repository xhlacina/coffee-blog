"use client";

import { Anchor, Group, Tabs, Text } from "@mantine/core";
import { NavLinks } from "@app/navigation";
import styles from "@styles/shared.module.css";

const links = [
  { label: "Blog", href: NavLinks.blog },
  { label: "About", href: NavLinks.about },
];

export function TabsNavBar() {
  return (
    <Group className={`${styles.navbar} ${styles.h3}`}>
      <Anchor href={NavLinks.home} underline="never">
        <Text>Coffee Blog</Text>
      </Anchor>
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
