import { Container, Title, Text } from "@mantine/core";

export default function Home() {
  return (
    <Container size="md" py="xl">
      <Title>Welcome to Coffee Blog</Title>
      <Text mt="md" c="dimmed">
        Your go-to place for coffee content.
      </Text>
    </Container>
  );
}
