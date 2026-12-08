
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Box, Heading, Text, VStack, HStack, SimpleGrid,
  Input, FormControl, FormLabel, Badge, Spinner, Divider
} from "@chakra-ui/react";

function FleetPlanning() {
  const [history, setHistory] = useState([]);
  const [availableBikes, setAvailableBikes] = useState(400);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/history")
      .then((res) => setHistory(res.data.history || []))
      .catch((err) => {
        console.error(err);
        setError("Unable to load prediction history.");
      })
      .finally(() => setLoading(false));
  }, []);

  const records = useMemo(() => history.filter(
    (item) => Number.isFinite(Number(item.predictedDemand))
  ), [history]);

  const demands = records.map((item) => Number(item.predictedDemand));

  const peakDemand = demands.length ? Math.max(...demands) : 0;
  const averageDemand = demands.length
    ? demands.reduce((sum, value) => sum + value, 0) / demands.length
    : 0;

  const shortage = Math.max(0, peakDemand - availableBikes);
  const surplus = Math.max(0, availableBikes - peakDemand);
  const recommendedCapacity = Math.ceil(peakDemand * 1.1);
  const additionalBikes = Math.max(0, recommendedCapacity - availableBikes);
  const utilization = availableBikes > 0
    ? Math.min(100, (averageDemand / availableBikes) * 100)
    : 0;

  if (loading) return <HStack py={20} justify="center"><Spinner /><Text>Loading fleet data...</Text></HStack>;

  return (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Heading size="lg" color="#172033">Fleet Planning & Optimization</Heading>
        <Text color="gray.500" fontSize="sm" mt={2}>
          Estimate fleet requirements using saved demand prediction scenarios.
        </Text>
      </Box>

      {error && <Text color="red.500">{error}</Text>}

      <Box bg="white" p={5} border="1px solid" borderColor="gray.200" borderRadius="xl">
        <FormControl maxW="350px">
          <FormLabel fontWeight="semibold">Assumed Available Fleet</FormLabel>
          <Input
            type="number"
            min="0"
            value={availableBikes}
            onChange={(e) => setAvailableBikes(Math.max(0, Number(e.target.value) || 0))}
          />
          <Text color="gray.500" fontSize="xs" mt={2}>
            Change this value to explore different fleet capacity scenarios.
          </Text>
        </FormControl>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4}>
        {[
          ["Peak Predicted Demand", `${Math.round(peakDemand)} bikes`, "blue"],
          ["Average Predicted Demand", `${Math.round(averageDemand)} bikes`, "purple"],
          ["Potential Shortage", `${Math.round(shortage)} bikes`, shortage > 0 ? "red" : "green"],
          ["Potential Surplus", `${Math.round(surplus)} bikes`, "green"]
        ].map(([title, value, color]) => (
          <Box key={title} bg="white" p={5} border="1px solid" borderColor="gray.200" borderRadius="xl">
            <Text color="gray.500" fontSize="sm">{title}</Text>
            <Heading size="xl" mt={3} color={`${color}.600`}>{value}</Heading>
          </Box>
        ))}
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={5}>
        <Box bg="white" p={6} border="1px solid" borderColor="gray.200" borderRadius="xl">
          <Heading size="md" mb={4}>Fleet Capacity Analysis</Heading>

          <VStack align="stretch" spacing={4}>
            <HStack justify="space-between">
              <Text color="gray.600">Available fleet</Text>
              <Text fontWeight="bold">{availableBikes} bikes</Text>
            </HStack>

            <HStack justify="space-between">
              <Text color="gray.600">Peak estimated demand</Text>
              <Text fontWeight="bold">{Math.round(peakDemand)} bikes</Text>
            </HStack>

            <Divider />

            <HStack justify="space-between">
              <Text color="gray.600">Estimated utilization at average demand</Text>
              <Text fontWeight="bold">{utilization.toFixed(1)}%</Text>
            </HStack>

            <Box bg="gray.100" h="12px" borderRadius="full" overflow="hidden">
              <Box
                bg={utilization > 90 ? "red.500" : "blue.500"}
                h="100%"
                w={`${utilization}%`}
                borderRadius="full"
              />
            </Box>

            <Text color="gray.500" fontSize="xs">
              Utilization is calculated as average predicted demand divided by the assumed fleet size.
            </Text>
          </VStack>
        </Box>

        <Box bg="white" p={6} border="1px solid" borderColor="gray.200" borderRadius="xl">
          <Heading size="md" mb={4}>Fleet Recommendation</Heading>

          {records.length === 0 ? (
            <Text color="gray.500" fontSize="sm">
              Make some predictions to generate a fleet recommendation.
            </Text>
          ) : (
            <VStack align="stretch" spacing={4}>
              <Badge colorScheme={additionalBikes > 0 ? "orange" : "green"} w="fit-content" px={3} py={1}>
                {additionalBikes > 0 ? "Additional capacity suggested" : "Current capacity is sufficient for peak scenario"}
              </Badge>

              <Heading size="2xl" color="#2563EB">
                {recommendedCapacity} bikes
              </Heading>

              <Text color="gray.600" fontSize="sm">
                Suggested planning capacity, based on 110% of the highest saved predicted demand.
              </Text>

              <Divider />

              <HStack justify="space-between">
                <Text color="gray.600" fontSize="sm">Additional bikes suggested</Text>
                <Text fontWeight="bold">{additionalBikes}</Text>
              </HStack>
            </VStack>
          )}
        </Box>
      </SimpleGrid>

      <Box bg="orange.50" p={4} borderRadius="lg">
        <Text color="orange.800" fontSize="sm">
          Planning limitation: the dataset contains system-wide hourly demand, not station-level inventory or real-time fleet availability. These are scenario estimates, not live operational instructions.
        </Text>
      </Box>
    </VStack>
  );
}

export default FleetPlanning;
