import { Title, Text } from "@mantine/core";
import Section from "@/components/Section";

export default function Home() {
  return (
    <>
      <Section>
        <Title>Welcome to Coffee Blog</Title>
        <Text mt="md" c="dimmed">
          Your go-to place for coffee content.
        </Text>
      </Section>
    </>
  );
}
