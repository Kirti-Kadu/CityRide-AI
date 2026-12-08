
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Box, Heading, Text, VStack, SimpleGrid, HStack, Badge, Spinner
} from "@chakra-ui/react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";

function Analytics() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/history")
      .then((res) => setHistory(res.data.history || []))
      .catch((err) => {
        console.error(err);
        setError("Unable to load saved prediction scenarios.");
      })
      .finally(() => setLoading(false));
  }, []);

  const records = useMemo(() => history.filter(
    (item) => Number.isFinite(Number(item.predictedDemand))
  ), [history]);

  const average = records.length
    ? records.reduce((sum, item) => sum + Number(item.predictedDemand), 0) / records.length
    : 0;

  const hourlyData = useMemo(() => {
    const grouped = {};
    records.forEach((item) => {
      const hour = Number(item.hr);
      if (!Number.isFinite(hour)) return;
      if (!grouped[hour]) grouped[hour] = { hour, total: 0, count: 0 };
      grouped[hour].total += Number(item.predictedDemand);
      grouped[hour].count += 1;
    });

    return Object.values(grouped)
      .map((item) => ({
        hour: `${String(item.hour).padStart(2, "0")}:00`,
        demand: Math.round(item.total / item.count),
        scenarios: item.count
      }))
      .sort((a, b) => a.hour.localeCompare(b.hour));
  }, [records]);

  const seasonData = useMemo(() => {
    const names = { 1: "Spring", 2: "Summer", 3: "Fall", 4: "Winter" };
    const grouped = {};
    records.forEach((item) => {
      const season = Number(item.season);
      if (!names[season]) return;
      if (!grouped[season]) grouped[season] = { name: names[season], total: 0, count: 0 };
      grouped[season].total += Number(item.predictedDemand);
      grouped[season].count += 1;
    });
    return Object.values(grouped).map((item) => ({
      name: item.name,
      demand: Math.round(item.total / item.count)
    }));
  }, [records]);

  const levelData = [
    { name: "Low", value: records.filter(x => Number(x.predictedDemand) < 300).length },
    { name: "Moderate", value: records.filter(x => Number(x.predictedDemand) >= 300 && Number(x.predictedDemand) < 600).length },
    { name: "High", value: records.filter(x => Number(x.predictedDemand) >= 600).length }
  ].filter(x => x.value > 0);

  const colors = ["#16A34A", "#F59E0B", "#DC2626"];

  if (loading) return <HStack py={20} justify="center"><Spinner /><Text>Loading analytics...</Text></HStack>;

  return (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Heading size="lg" color="#172033">Demand Analytics</Heading>
        <Text color="gray.500" fontSize="sm" mt={2}>
          Explore patterns across saved model prediction scenarios.
        </Text>
      </Box>

      {error && <Text color="red.500">{error}</Text>}

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
        {[
          ["Saved Scenarios", records.length],
          ["Average Predicted Demand", `${Math.round(average)} bikes`],
          ["Highest Predicted Demand", `${Math.round(Math.max(0, ...records.map(x => Number(x.predictedDemand))))} bikes`]
        ].map(([label, value]) => (
          <Box key={label} bg="white" p={5} border="1px solid" borderColor="gray.200" borderRadius="xl">
            <Text color="gray.500" fontSize="sm">{label}</Text>
            <Heading size="xl" mt={3}>{value}</Heading>
          </Box>
        ))}
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={5}>
        <Box bg="white" p={5} border="1px solid" borderColor="gray.200" borderRadius="xl">
          <Heading size="md" mb={1}>Average Predicted Demand by Hour</Heading>
          <Text color="gray.500" fontSize="xs" mb={5}>Average of saved scenarios for each selected hour</Text>
          {hourlyData.length ? (
            <Box h="300px">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="demand" name="Average demand" fill="#3B82F6" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          ) : <Text color="gray.500" py={16} textAlign="center">No hourly scenario data available.</Text>}
        </Box>

        <Box bg="white" p={5} border="1px solid" borderColor="gray.200" borderRadius="xl">
          <Heading size="md" mb={1}>Demand Level Distribution</Heading>
          <Text color="gray.500" fontSize="xs" mb={5}>Scenario count by demand category</Text>
          {levelData.length ? (
            <Box h="300px">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={levelData} dataKey="value" nameKey="name" outerRadius={100} label>
                    {levelData.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[["Low", "Moderate", "High"].indexOf(entry.name)]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          ) : <Text color="gray.500" py={16} textAlign="center">No demand category data available.</Text>}
        </Box>
      </SimpleGrid>

      <Box bg="white" p={5} border="1px solid" borderColor="gray.200" borderRadius="xl">
        <Heading size="md" mb={1}>Average Predicted Demand by Season</Heading>
        <Text color="gray.500" fontSize="xs" mb={5}>Based only on saved scenarios with season information</Text>
        {seasonData.length ? (
          <Box h="280px">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seasonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="demand" name="Average demand" fill="#7C3AED" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        ) : <Text color="gray.500" py={10}>No seasonal scenario data available.</Text>}
      </Box>

      <Box bg="blue.50" p={4} borderRadius="lg">
        <Text color="blue.800" fontSize="sm">
          Note: These charts summarize user-generated prediction scenarios. They are not a reconstruction of the original UCI historical rental dataset.
        </Text>
      </Box>
    </VStack>
  );
}

export default Analytics;
