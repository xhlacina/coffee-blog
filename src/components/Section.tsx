import { Box } from "@mantine/core";
import styles from "@/styles/shared.module.css";

interface SectionProps {
  children: React.ReactNode;
}

export default function Section({ children }: SectionProps) {
  return <Box className={styles.section}>{children}</Box>;
}
