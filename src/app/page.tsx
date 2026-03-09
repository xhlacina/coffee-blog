import { Text, Button, Group, Stack, Image } from "@mantine/core";
import Section from "@/components/Section";
import styles from "@/styles/shared.module.css";

export default function Home() {
  return (
    <>
      <Section>
        <Text
          className={`${styles.h0}`}
          style={{ gridColumn: "3 / span 3", overflowWrap: "break-word" }}
        >
          Dive into coffee culture
        </Text>

        <Group gap="10px" style={{ gridColumn: "3 / span 2" }}>
          <Text style={{ padding: "20px 0px" }}>
            Your go-to place for coffee content.
          </Text>
          <Button>Explore</Button>
          <Button variant="outline">Learn more</Button>
        </Group>

        <Stack style={{ gridColumn: "11 / -1", gridRow: "1 / -1" }}>
          <Image src="/h_placeholder.png" alt="Coffee 1" />
          <Image src="/h_placeholder.png" alt="Coffee 2" />
          <Image src="/h_placeholder.png" alt="Coffee 3" />
        </Stack>
      </Section>
    </>
  );
}
