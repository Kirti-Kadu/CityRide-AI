
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Grid,
  GridItem,
  Flex,
  Text,
  Heading,
  HStack,
  VStack,
  Badge,
  Spinner,
  Icon,
  SimpleGrid,
  Divider,
} from "@chakra-ui/react";


import {
  FiActivity,
  FiBarChart2,
  FiClock,
  FiNavigation,
  FiTrendingUp,
} from "react-icons/fi";


import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const API = "http://localhost:5000";

function StatCard({ title, value, subtitle, icon, color }) {
  return (
    <Box
      bg="white"
      p={5}
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.200"
      boxShadow="sm"
    >
      <Flex justify="space-between" align="start">
        <Box>
          <Text fontSize="sm" color="gray.500" fontWeight="medium">
            {title}
          </Text>

          <Heading size="xl" mt={3} color="#172033">
            {value}
          </Heading>

          <Text fontSize="xs" color="gray.500" mt={2}>
            {subtitle}
          </Text>
        </Box>

        <Flex
          w="44px"
          h="44px"
          borderRadius="lg"
          bg={color + "15"}
          align="center"
          justify="center"
        >
          <Icon as={icon} boxSize={5} color={color} />
        </Flex>
      </Flex>
    </Box>
  );
}

function Overview() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOverviewData();
  }, []);

  const fetchOverviewData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API}/api/history`);

      const records = response.data.history || [];
      setHistory(records);
    } catch (err) {
      console.error("Overview data fetching failed:", err);
      setError("Unable to load prediction data. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  const demands = history
    .map((item) => Number(item.predictedDemand))
    .filter((value) => Number.isFinite(value));

  const totalPredictions = history.length;

  const averageDemand = demands.length
    ? Math.round(demands.reduce((sum, value) => sum + value, 0) / demands.length)
    : 0;

  const highestDemand = demands.length
    ? Math.round(Math.max(...demands))
    : 0;

  const latestDemand = demands.length ? Math.round(demands[0]) : 0;

  const chartData = [...history]
    .reverse()
    .map((item, index) => ({
      name: `Prediction ${index + 1}`,
      demand: Math.round(Number(item.predictedDemand) || 0),
      hour: item.hr,
    }));

  const recentRecords = history.slice(0, 5);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Flex justify="center" align="center" minH="60vh">
        <VStack spacing={3}>
          <Spinner size="xl" color="blue.500" />
          <Text color="gray.500">Loading CityRide dashboard...</Text>
        </VStack>
      </Flex>
    );
  }

  return (
    <VStack align="stretch" spacing={7}>

      {/* Welcome Section */}
      <Flex
        justify="space-between"
        align={{ base: "start", md: "center" }}
        direction={{ base: "column", md: "row" }}
        gap={3}
      >
        <Box>
          <Heading size="lg" color="#172033">
            Mobility Overview
          </Heading>

          <Text color="gray.500" fontSize="sm" mt={2}>
            Monitor bike demand predictions and system activity.
          </Text>
        </Box>

        <Badge
          colorScheme="green"
          px={3}
          py={2}
          borderRadius="full"
        >
          CityRide AI Dashboard
        </Badge>
      </Flex>

      {error && (
        <Box
          bg="red.50"
          border="1px solid"
          borderColor="red.200"
          p={4}
          borderRadius="lg"
        >
          <Text color="red.600" fontSize="sm">
            {error}
          </Text>
        </Box>
      )}

      {/* KPI Cards */}
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={5}>
        <StatCard
          title="Total Predictions"
          value={totalPredictions}
          subtitle="Saved prediction records"
          icon={FiActivity}
          color="#2563EB"
        />

        <StatCard
          title="Average Demand"
          value={`${averageDemand} bikes`}
          subtitle="Across saved predictions"
          icon={FiTrendingUp}
          color="#0891B2"
        />

        <StatCard
          title="Highest Demand"
          value={`${highestDemand} bikes`}
          subtitle="Highest saved prediction"
          icon={FiBarChart2}
          color="#7C3AED"
        />

        <StatCard
          title="Latest Prediction"
          value={`${latestDemand} bikes`}
          subtitle="Most recent saved result"
          icon={FiNavigation}
          color="#059669"
        />
      </SimpleGrid>

      {/* Main Chart */}
      <Box
        bg="white"
        p={{ base: 4, md: 6 }}
        borderRadius="xl"
        border="1px solid"
        borderColor="gray.200"
        boxShadow="sm"
      >
        <Flex
          justify="space-between"
          align="center"
          mb={5}
          wrap="wrap"
          gap={2}
        >
          <Box>
            <Heading size="md" color="#172033">
              Recent Demand Activity
            </Heading>

            <Text color="gray.500" fontSize="sm" mt={1}>
              Demand values from your saved prediction scenarios
            </Text>
          </Box>

          <Badge colorScheme="blue" variant="subtle">
            Prediction History
          </Badge>
        </Flex>

        {chartData.length > 0 ? (
          <Box w="100%" h="300px">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  interval="preserveStartEnd"
                />

                <YAxis
                  tick={{ fontSize: 11 }}
                  label={{
                    value: "Predicted Bikes",
                    angle: -90,
                    position: "insideLeft",
                    style: { fontSize: 11 },
                  }}
                />

                <Tooltip
                  formatter={(value) => [`${value} bikes`, "Predicted demand"]}
                />

                <Area
                  type="monotone"
                  dataKey="demand"
                  stroke="#2563EB"
                  strokeWidth={3}
                  fill="url(#demandGradient)"
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        ) : (
          <Flex
            h="250px"
            justify="center"
            align="center"
            direction="column"
            gap={3}
          >
            <Icon as={FiBarChart2} boxSize={10} color="gray.300" />
            <Text color="gray.500" fontSize="sm">
              No prediction data available yet.
            </Text>
            <Text color="gray.400" fontSize="xs">
              Make your first prediction to see demand activity here.
            </Text>
          </Flex>
        )}
      </Box>

      {/* Recent Activity */}
      <Box
        bg="white"
        p={{ base: 4, md: 6 }}
        borderRadius="xl"
        border="1px solid"
        borderColor="gray.200"
        boxShadow="sm"
      >
        <Flex justify="space-between" align="center" mb={5}>
          <Box>
            <Heading size="md" color="#172033">
              Recent Predictions
            </Heading>

            <Text fontSize="sm" color="gray.500" mt={1}>
              Latest saved prediction activity
            </Text>
          </Box>

          <Icon as={FiClock} color="gray.400" boxSize={5} />
        </Flex>

        {recentRecords.length > 0 ? (
          <VStack align="stretch" spacing={0}>
            {recentRecords.map((item, index) => (
              <Box key={item._id || index}>
                <Flex
                  justify="space-between"
                  align="center"
                  py={4}
                  gap={3}
                >
                  <HStack spacing={3}>
                    <Flex
                      w="40px"
                      h="40px"
                      bg="blue.50"
                      borderRadius="lg"
                      align="center"
                      justify="center"
                    >
                      <Icon as={FiNavigation} color="blue.500" />
                    </Flex>

                    <Box>
                      <Text fontWeight="semibold" fontSize="sm">
                        Demand Prediction
                      </Text>

                      <Text fontSize="xs" color="gray.500">
                        {formatDate(item.createdAt)}
                      </Text>
                    </Box>
                  </HStack>

                  <Box textAlign="right">
                    <Text fontWeight="bold" color="#172033">
                      {Math.round(Number(item.predictedDemand) || 0)} bikes
                    </Text>

                    <Text fontSize="xs" color="gray.500">
                      Hour: {String(item.hr ?? "--").padStart(2, "0")}:00
                    </Text>
                  </Box>
                </Flex>

                {index !== recentRecords.length - 1 && (
                  <Divider borderColor="gray.100" />
                )}
              </Box>
            ))}
          </VStack>
        ) : (
          <Text color="gray.500" fontSize="sm" py={8} textAlign="center">
            Your recent predictions will appear here.
          </Text>
        )}
      </Box>

      {/* Footer note */}
      <Text color="gray.400" fontSize="xs" textAlign="center">
        CityRide AI · Smart Urban Mobility Intelligence
      </Text>

    </VStack>
  );
}

export default Overview;
